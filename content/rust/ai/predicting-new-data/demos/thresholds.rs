const INPUTS: usize = 25;
const HIDDEN: usize = 6;
const OUTPUTS: usize = 3;
const LABELS: [u8; OUTPUTS] = [0, 1, 7];

const PICTURES: [(&str, u8); 6] = [
    (".###.#...##...##...#.###.", 0),
    ("..#...##....#....#...###.", 1),
    ("#####....#...#...#....#..", 7),
    (".##..#..#.#..#.#..#..##..", 0),
    ("..#....#....#....#...###.", 1),
    ("####....#...#...#....#...", 7),
];

struct Lcg {
    seed: u32,
}

impl Lcg {
    fn next(&mut self) -> f32 {
        self.seed = self.seed.wrapping_mul(1103515245).wrapping_add(12345);
        ((self.seed >> 16) & 0x7fff) as f32 / 32768.0 - 0.5
    }
}

fn neuron(weights: &[f32], bias: f32, inputs: &[f32]) -> f32 {
    let mut z = bias;
    for j in 0..inputs.len() {
        z += weights[j] * inputs[j];
    }
    1.0 / (1.0 + (-z).exp())
}

// Checks a picture, and turns it into 25 numbers: 1 for ink, 0 for paper.
fn prepare(picture: &str) -> Option<Vec<f32>> {
    if picture.chars().count() != INPUTS || !picture.chars().all(|c| c == '#' || c == '.') {
        return None;
    }
    Some(picture.chars().map(|c| if c == '#' { 1.0 } else { 0.0 }).collect())
}

struct Network {
    hidden_weights: Vec<f32>,
    hidden_bias: Vec<f32>,
    output_weights: Vec<f32>,
    output_bias: Vec<f32>,
}

impl Network {
    fn empty() -> Network {
        Network {
            hidden_weights: vec![0.0; HIDDEN * INPUTS],
            hidden_bias: vec![0.0; HIDDEN],
            output_weights: vec![0.0; OUTPUTS * HIDDEN],
            output_bias: vec![0.0; OUTPUTS],
        }
    }

    fn forward(&self, x: &[f32]) -> (Vec<f32>, Vec<f32>) {
        let mut hidden = Vec::new();
        for i in 0..HIDDEN {
            hidden.push(neuron(&self.hidden_weights[i * INPUTS..(i + 1) * INPUTS], self.hidden_bias[i], x));
        }
        let mut p = Vec::new();
        for i in 0..OUTPUTS {
            p.push(neuron(&self.output_weights[i * HIDDEN..(i + 1) * HIDDEN], self.output_bias[i], &hidden));
        }
        (hidden, p)
    }

    fn train_step(&mut self, x: &[f32], label: u8, rate: f32) {
        let (hidden, p) = self.forward(x);
        let mut output_blame = [0.0; OUTPUTS];
        for i in 0..OUTPUTS {
            let y = if LABELS[i] == label { 1.0 } else { 0.0 };
            output_blame[i] = 2.0 * (p[i] - y) / OUTPUTS as f32 * p[i] * (1.0 - p[i]);
        }
        let mut hidden_blame = [0.0; HIDDEN];
        for j in 0..HIDDEN {
            let mut sum = 0.0;
            for i in 0..OUTPUTS {
                sum += output_blame[i] * self.output_weights[i * HIDDEN + j];
            }
            hidden_blame[j] = sum * hidden[j] * (1.0 - hidden[j]);
        }
        for i in 0..OUTPUTS {
            for j in 0..HIDDEN {
                self.output_weights[i * HIDDEN + j] -= rate * output_blame[i] * hidden[j];
            }
            self.output_bias[i] -= rate * output_blame[i];
        }
        for i in 0..HIDDEN {
            for j in 0..INPUTS {
                self.hidden_weights[i * INPUTS + j] -= rate * hidden_blame[i] * x[j];
            }
            self.hidden_bias[i] -= rate * hidden_blame[i];
        }
    }

    fn train(rng: &mut Lcg, epochs: usize, rate: f32) -> Network {
        let mut net = Network::empty();
        for weight in net.hidden_weights.iter_mut() {
            *weight = rng.next();
        }
        for weight in net.output_weights.iter_mut() {
            *weight = rng.next();
        }
        for _ in 0..epochs {
            for (picture, label) in PICTURES {
                net.train_step(&prepare(picture).expect("a training picture"), label, rate);
            }
        }
        net
    }
}

fn biggest(p: &[f32]) -> usize {
    let mut best = 0;
    for i in 1..p.len() {
        if p[i] > p[best] {
            best = i;
        }
    }
    best
}

const SLIPS: usize = 300;

fn main() {
    let mut rng = Lcg { seed: 1 };
    let net = Network::train(&mut rng, 200, 1.0);
    let mut sure = vec![0.0_f32; SLIPS];
    let mut right = vec![false; SLIPS];
    for s in 0..SLIPS {
        let (clean, label) = PICTURES[s % PICTURES.len()];
        let mut messy = String::new();
        for c in clean.chars() {
            let mut ink = c == '#';
            if rng.next() < -0.3 {
                ink = !ink;
            }
            messy.push(if ink { '#' } else { '.' });
        }
        let (_, p) = net.forward(&prepare(&messy).expect("a picture"));
        right[s] = LABELS[biggest(&p)] == label;
        sure[s] = p[biggest(&p)];
    }
    let thresholds = [0.0, 0.5, 0.7, 0.9];
    println!("threshold  automatic  wrong  to a person");
    for threshold in thresholds {
        let mut automatic = 0;
        let mut wrong = 0;
        for s in 0..SLIPS {
            if sure[s] >= threshold {
                automatic += 1;
                if !right[s] {
                    wrong += 1;
                }
            }
        }
        println!("     {:.2}  {:9}  {:5}  {:11}", threshold, automatic, wrong, SLIPS - automatic);
    }
}
