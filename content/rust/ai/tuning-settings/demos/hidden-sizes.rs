const INPUTS: usize = 25;
const OUTPUTS: usize = 3;
const SLIPS: usize = 60;

// Three clean shapes of 5 by 5 pixels: the digits 0, 1 and 7.
const SHAPES: [&str; OUTPUTS] = [
    ".###.#...##...##...#.###.",
    "..#...##....#....#...###.",
    "#####....#...#...#....#..",
];
const LABELS: [u8; OUTPUTS] = [0, 1, 7];

struct Lcg {
    seed: u32,
}

impl Lcg {
    fn next(&mut self) -> f32 {
        self.seed = self.seed.wrapping_mul(1103515245).wrapping_add(12345);
        ((self.seed >> 16) & 0x7fff) as f32 / 32768.0 - 0.5
    }
}

struct Slip {
    x: [f32; INPUTS],
    label: u8,
}

// A practice slip: one of the three shapes, and about 1 pixel in 5 is wrong.
fn make_slip(rng: &mut Lcg, place: usize) -> Slip {
    let mut x = [0.0; INPUTS];
    let shape = SHAPES[place].as_bytes();
    for j in 0..INPUTS {
        x[j] = if shape[j] == b'#' { 1.0 } else { 0.0 };
        if rng.next() < -0.3 {
            x[j] = 1.0 - x[j];
        }
    }
    Slip { x, label: LABELS[place] }
}

fn neuron(weights: &[f32], bias: f32, inputs: &[f32]) -> f32 {
    let mut z = bias;
    for j in 0..inputs.len() {
        z += weights[j] * inputs[j];
    }
    1.0 / (1.0 + (-z).exp())
}

// The setting `hidden_count` is the number of rows in `hidden_weights`.
struct Net {
    hidden_weights: Vec<Vec<f32>>,
    hidden_bias: Vec<f32>,
    output_weights: Vec<Vec<f32>>,
    output_bias: Vec<f32>,
}

impl Net {
    fn new(hidden_count: usize, rng: &mut Lcg) -> Net {
        let mut hidden_weights = Vec::new();
        for _ in 0..hidden_count {
            hidden_weights.push((0..INPUTS).map(|_| rng.next()).collect());
        }
        let mut output_weights = Vec::new();
        for _ in 0..OUTPUTS {
            output_weights.push((0..hidden_count).map(|_| rng.next()).collect());
        }
        Net { hidden_weights, hidden_bias: vec![0.0; hidden_count], output_weights, output_bias: vec![0.0; OUTPUTS] }
    }

    fn forward(&self, x: &[f32]) -> (Vec<f32>, Vec<f32>) {
        let mut hidden = Vec::new();
        for i in 0..self.hidden_weights.len() {
            hidden.push(neuron(&self.hidden_weights[i], self.hidden_bias[i], x));
        }
        let mut p = Vec::new();
        for i in 0..OUTPUTS {
            p.push(neuron(&self.output_weights[i], self.output_bias[i], &hidden));
        }
        (hidden, p)
    }

    fn train_step(&mut self, slip: &Slip, rate: f32) {
        let (hidden, p) = self.forward(&slip.x);
        let mut output_blame = [0.0; OUTPUTS];
        for i in 0..OUTPUTS {
            let y = if LABELS[i] == slip.label { 1.0 } else { 0.0 };
            output_blame[i] = 2.0 * (p[i] - y) / OUTPUTS as f32 * p[i] * (1.0 - p[i]);
        }
        let mut hidden_blame = vec![0.0; hidden.len()];
        for j in 0..hidden.len() {
            let mut sum = 0.0;
            for i in 0..OUTPUTS {
                sum += output_blame[i] * self.output_weights[i][j];
            }
            hidden_blame[j] = sum * hidden[j] * (1.0 - hidden[j]);
        }
        for i in 0..OUTPUTS {
            for j in 0..hidden.len() {
                self.output_weights[i][j] -= rate * output_blame[i] * hidden[j];
            }
            self.output_bias[i] -= rate * output_blame[i];
        }
        for i in 0..hidden.len() {
            for j in 0..INPUTS {
                self.hidden_weights[i][j] -= rate * hidden_blame[i] * slip.x[j];
            }
            self.hidden_bias[i] -= rate * hidden_blame[i];
        }
    }

    fn answer(&self, x: &[f32]) -> u8 {
        let (_, p) = self.forward(x);
        let mut best = 0;
        for i in 1..OUTPUTS {
            if p[i] > p[best] {
                best = i;
            }
        }
        LABELS[best]
    }

    fn count_right(&self, slips: &[Slip]) -> usize {
        slips.iter().filter(|s| self.answer(&s.x) == s.label).count()
    }
}

fn train(hidden_count: usize, slips: &[Slip], epochs: usize, rate: f32) -> Net {
    let mut rng = Lcg { seed: 1 };
    let mut net = Net::new(hidden_count, &mut rng);
    for _ in 0..epochs {
        for slip in slips {
            net.train_step(slip, rate);
        }
    }
    net
}

fn main() {
    let mut rng = Lcg { seed: 1 };
    let mut training = Vec::new();
    let mut validation = Vec::new();
    let mut test = Vec::new();
    for n in 0..SLIPS {
        training.push(make_slip(&mut rng, n % OUTPUTS));
    }
    for n in 0..SLIPS {
        validation.push(make_slip(&mut rng, n % OUTPUTS));
    }
    for n in 0..SLIPS {
        test.push(make_slip(&mut rng, n % OUTPUTS));
    }

    let mut best = 0;
    let mut chosen = 0;
    for hidden_count in [1, 2, 4, 6, 8] {
        let net = train(hidden_count, &training, 200, 1.0);
        let v = net.count_right(&validation);
        println!(
            "{} hidden: training {} of 60, validation {} of 60",
            hidden_count,
            net.count_right(&training),
            v
        );
        if v > best {
            best = v;
            chosen = hidden_count;
        }
    }
    let net = train(chosen, &training, 200, 1.0);
    println!("chosen: {} hidden, test {} of 60", chosen, net.count_right(&test));
}
