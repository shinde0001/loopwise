use std::fs;

const INPUTS: usize = 25;
const HIDDEN: usize = 6;
const OUTPUTS: usize = 3;
const PARAMETERS: usize = HIDDEN * INPUTS + HIDDEN + OUTPUTS * HIDDEN + OUTPUTS;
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

fn pixels(text: &str) -> Vec<f32> {
    text.chars().map(|c| if c == '#' { 1.0 } else { 0.0 }).collect()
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

    fn train(epochs: usize, rate: f32) -> Network {
        let mut rng = Lcg { seed: 1 };
        let mut net = Network::empty();
        for weight in net.hidden_weights.iter_mut() {
            *weight = rng.next();
        }
        for weight in net.output_weights.iter_mut() {
            *weight = rng.next();
        }
        for _ in 0..epochs {
            for (picture, label) in PICTURES {
                net.train_step(&pixels(picture), label, rate);
            }
        }
        net
    }

    fn tables(&self) -> [&Vec<f32>; 4] {
        [&self.hidden_weights, &self.hidden_bias, &self.output_weights, &self.output_bias]
    }

    fn save(&self, name: &str) -> std::io::Result<()> {
        let mut text = format!("digit-network 1\nsizes {} {} {}\nlabels 0 1 7\n", INPUTS, HIDDEN, OUTPUTS);
        for table in self.tables() {
            for number in table {
                text.push_str(&format!("{}\n", number));
            }
        }
        fs::write(name, text)
    }

    fn load(name: &str) -> Result<Network, String> {
        let text = fs::read_to_string(name).map_err(|_| String::from("the file cannot be opened"))?;
        let mut lines = text.lines();
        let header: Vec<&str> = lines.next().unwrap_or("").split_whitespace().collect();
        if header.len() != 2 || header[0] != "digit-network" {
            return Err(String::from("this is not a network file"));
        }
        if header[1] != "1" {
            return Err(String::from("wrong version"));
        }
        if lines.next() != Some("sizes 25 6 3") {
            return Err(String::from("wrong sizes"));
        }
        if lines.next() != Some("labels 0 1 7") {
            return Err(String::from("wrong labels"));
        }
        let mut numbers: Vec<f32> = Vec::new();
        for line in lines {
            match line.trim().parse::<f32>() {
                Ok(number) if number.is_finite() => numbers.push(number),
                _ => return Err(format!("not a usable number: {}", line)),
            }
        }
        if numbers.len() != PARAMETERS {
            return Err(String::from("numbers are missing"));
        }
        let (hidden_weights, rest) = numbers.split_at(HIDDEN * INPUTS);
        let (hidden_bias, rest) = rest.split_at(HIDDEN);
        let (output_weights, output_bias) = rest.split_at(OUTPUTS * HIDDEN);
        Ok(Network {
            hidden_weights: hidden_weights.to_vec(),
            hidden_bias: hidden_bias.to_vec(),
            output_weights: output_weights.to_vec(),
            output_bias: output_bias.to_vec(),
        })
    }

    fn ask(&self, moment: &str) {
        let (_, p) = self.forward(&pixels("####.....#...#...#....#.."));
        println!("{} 0: {:.6}  1: {:.6}  7: {:.6}", moment, p[0], p[1], p[2]);
    }
}

fn main() {
    let net = Network::train(200, 1.0);
    net.ask("trained:  ");
    if net.save("digits.model").is_err() {
        println!("saving failed");
        return;
    }
    Network::empty().ask("forgotten:");
    match Network::load("digits.model") {
        Ok(loaded) => {
            loaded.ask("loaded:   ");
            println!("{} numbers came back", PARAMETERS);
        }
        Err(problem) => println!("not loaded: {}", problem),
    }
}
