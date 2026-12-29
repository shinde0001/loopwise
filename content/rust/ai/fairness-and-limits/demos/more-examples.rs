const INPUTS: usize = 25;
const HIDDEN: usize = 6;
const OUTPUTS: usize = 3;
const LABELS: [usize; OUTPUTS] = [0, 1, 7];

const ZERO: &str = ".###.#...##...##...#.###.";
const ONE: &str = "..#...##....#....#...###.";
const SEVEN: &str = "#####....#...#...#...#...";
const BARRED: &str = "####...#..####...#...#...";

struct Reader {
    hidden_weights: Vec<f32>,
    hidden_bias: Vec<f32>,
    output_weights: Vec<f32>,
    output_bias: Vec<f32>,
    seed: u32,
}

fn sigmoid(z: f32) -> f32 {
    1.0 / (1.0 + (-z).exp())
}

fn neuron(weights: &[f32], bias: f32, inputs: &[f32]) -> f32 {
    let mut z = bias;
    for (w, x) in weights.iter().zip(inputs) {
        z += w * x;
    }
    sigmoid(z)
}

impl Reader {
    fn random_weight(&mut self) -> f32 {
        self.seed = self.seed.wrapping_mul(1103515245).wrapping_add(12345);
        ((self.seed >> 16) & 0x7fff) as f32 / 32768.0 - 0.5
    }

    fn new() -> Reader {
        let mut r = Reader { hidden_weights: vec![], hidden_bias: vec![0.0; HIDDEN], output_weights: vec![], output_bias: vec![0.0; OUTPUTS], seed: 1 };
        for _ in 0..HIDDEN * INPUTS {
            let w = r.random_weight();
            r.hidden_weights.push(w);
        }
        for _ in 0..OUTPUTS * HIDDEN {
            let w = r.random_weight();
            r.output_weights.push(w);
        }
        r
    }

    fn forward(&self, x: &[f32]) -> (Vec<f32>, Vec<f32>) {
        let hidden: Vec<f32> = (0..HIDDEN)
            .map(|i| neuron(&self.hidden_weights[i * INPUTS..(i + 1) * INPUTS], self.hidden_bias[i], x))
            .collect();
        let p: Vec<f32> = (0..OUTPUTS)
            .map(|i| neuron(&self.output_weights[i * HIDDEN..(i + 1) * HIDDEN], self.output_bias[i], &hidden))
            .collect();
        (hidden, p)
    }

    fn train_step(&mut self, x: &[f32], digit: usize, rate: f32) {
        let (hidden, p) = self.forward(x);
        let mut output_blame = [0.0_f32; OUTPUTS];
        for i in 0..OUTPUTS {
            let y = if LABELS[i] == digit { 1.0 } else { 0.0 };
            output_blame[i] = 2.0 * (p[i] - y) / OUTPUTS as f32 * p[i] * (1.0 - p[i]);
        }
        let mut hidden_blame = [0.0_f32; HIDDEN];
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

    fn messy(&mut self, picture: &str) -> Vec<f32> {
        let mut x = Vec::new();
        for c in picture.chars() {
            let mut ink = c == '#';
            if self.random_weight() < -0.4 {
                ink = !ink;
            }
            x.push(if ink { 1.0 } else { 0.0 });
        }
        x
    }

    fn train(&mut self, rounds: usize, with_bar: usize) {
        for round in 0..rounds {
            let bar_now = with_bar > 0 && round % (rounds / with_bar) == 0;
            for (picture, digit) in [(ZERO, 0), (ONE, 1), (if bar_now { BARRED } else { SEVEN }, 7)] {
                let x = self.messy(picture);
                self.train_step(&x, digit, 1.0);
            }
        }
    }

    fn right_of(&mut self, picture: &str, digit: usize, slips: usize) -> usize {
        let mut right = 0;
        for _ in 0..slips {
            let x = self.messy(picture);
            let (_, p) = self.forward(&x);
            let best = (1..OUTPUTS).fold(0, |b, i| if p[i] > p[b] { i } else { b });
            if LABELS[best] == digit {
                right += 1;
            }
        }
        right
    }
}

fn main() {
    for with_bar in [0, 3, 30, 150] {
        let mut reader = Reader::new();
        reader.train(300, with_bar);
        let without = reader.right_of(SEVEN, 7, 100);
        let with = reader.right_of(BARRED, 7, 100);
        println!("{:3} of 300 training sevens with a bar: no bar {} of 100, bar {} of 100", with_bar, without, with);
    }
}
