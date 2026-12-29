const INPUTS: usize = 25;
const HIDDEN: usize = 6;
const OUTPUTS: usize = 3;
const LABELS: [usize; OUTPUTS] = [0, 1, 7];

const PICTURES: [([&str; 5], usize); 6] = [
    ([".###.", "#...#", "#...#", "#...#", ".###."], 0),
    (["..#..", ".##..", "..#..", "..#..", ".###."], 1),
    (["#####", "....#", "...#.", "..#..", "..#.."], 7),
    ([".##..", "#..#.", "#..#.", "#..#.", ".##.."], 0),
    (["..#..", "..#..", "..#..", "..#..", ".###."], 1),
    (["####.", "...#.", "..#..", ".#...", ".#..."], 7),
];

struct Generator(u32);

impl Generator {
    fn weight(&mut self) -> f64 {
        self.0 = self.0.wrapping_mul(1103515245).wrapping_add(12345);
        ((self.0 >> 16) & 0x7fff) as f64 / 32768.0 - 0.5
    }
}

struct Layer {
    weights: Vec<Vec<f64>>,
    biases: Vec<f64>,
}

impl Layer {
    fn random(inputs: usize, neurons: usize, generator: &mut Generator) -> Layer {
        let weights = (0..neurons)
            .map(|_| (0..inputs).map(|_| generator.weight()).collect())
            .collect();
        Layer { weights, biases: vec![0.0; neurons] }
    }

    fn forward(&self, x: &[f64]) -> Vec<f64> {
        let mut out = Vec::new();
        for (row, bias) in self.weights.iter().zip(&self.biases) {
            let z: f64 = bias + row.iter().zip(x).map(|(w, x)| w * x).sum::<f64>();
            out.push(1.0 / (1.0 + (-z).exp()));
        }
        out
    }

    fn learn(&mut self, blame: &[f64], inputs: &[f64], rate: f64) {
        for (i, row) in self.weights.iter_mut().enumerate() {
            for (w, x) in row.iter_mut().zip(inputs) {
                *w -= rate * blame[i] * x;
            }
            self.biases[i] -= rate * blame[i];
        }
    }
}

struct Network {
    hidden: Layer,
    output: Layer,
}

impl Network {
    fn train_step(&mut self, x: &[f64], y: &[f64], rate: f64) {
        let hidden = self.hidden.forward(x);
        let p = self.output.forward(&hidden);
        let mut output_blame = Vec::new();
        for i in 0..OUTPUTS {
            output_blame.push(2.0 * (p[i] - y[i]) / OUTPUTS as f64 * p[i] * (1.0 - p[i]));
        }
        let mut hidden_blame = Vec::new();
        for j in 0..HIDDEN {
            let mut sum = 0.0;
            for i in 0..OUTPUTS {
                sum += output_blame[i] * self.output.weights[i][j];
            }
            hidden_blame.push(sum * hidden[j] * (1.0 - hidden[j]));
        }
        self.output.learn(&output_blame, &hidden, rate);
        self.hidden.learn(&hidden_blame, x, rate);
    }
}

fn pixels(picture: &[&str; 5]) -> Vec<f64> {
    picture.concat().chars().map(|c| if c == '#' { 1.0 } else { 0.0 }).collect()
}

fn targets(digit: usize) -> Vec<f64> {
    LABELS.iter().map(|&l| if l == digit { 1.0 } else { 0.0 }).collect()
}

fn mean_loss(network: &Network) -> (f64, usize) {
    let mut sum = 0.0;
    let mut right = 0;
    for (picture, digit) in &PICTURES {
        let p = network.output.forward(&network.hidden.forward(&pixels(picture)));
        for (p, y) in p.iter().zip(targets(*digit)) {
            sum += (p - y) * (p - y);
        }
        let best = (0..OUTPUTS).max_by(|&a, &b| p[a].total_cmp(&p[b])).unwrap();
        if LABELS[best] == *digit {
            right += 1;
        }
    }
    (sum / (PICTURES.len() * OUTPUTS) as f64, right)
}

fn main() {
    for rate in [0.01, 0.1, 1.0, 10.0] {
        let mut generator = Generator(1);
        let mut network = Network {
            hidden: Layer::random(INPUTS, HIDDEN, &mut generator),
            output: Layer::random(HIDDEN, OUTPUTS, &mut generator),
        };
        for _ in 0..100 {
            for (picture, digit) in &PICTURES {
                network.train_step(&pixels(picture), &targets(*digit), rate);
            }
        }
        let (loss, right) = mean_loss(&network);
        println!("rate {:5.2}: loss {:.3}, right {} of {}", rate, loss, right, PICTURES.len());
    }
}
