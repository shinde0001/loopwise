struct Layer {
    weights: Vec<Vec<f64>>,
    biases: Vec<f64>,
}

impl Layer {
    fn forward(&self, x: &[f64]) -> Vec<f64> {
        let mut out = Vec::new();
        for (row, bias) in self.weights.iter().zip(&self.biases) {
            let mut z = *bias;
            for (w, x) in row.iter().zip(x) {
                z += w * x;
            }
            out.push(1.0 / (1.0 + (-z).exp()));
        }
        out
    }
}

fn pixels(picture: &str) -> Vec<f64> {
    picture.chars().map(|c| if c == '#' { 1.0 } else { 0.0 }).collect()
}

fn main() {
    let hidden = Layer {
        weights: vec![
            vec![
                -1.0, 0.0, 0.0, 0.0, -1.0, //
                1.0, 0.0, 0.0, 0.0, 0.0, //
                1.0, 0.0, 0.0, -1.0, 1.0, //
                1.0, 0.0, -1.0, 0.0, 1.0, //
                0.0, 1.0, 0.0, 1.0, 0.0,
            ],
            vec![
                -1.0, -1.0, 0.0, -1.0, -1.0, //
                0.0, 1.0, 1.0, 0.0, -1.0, //
                0.0, 0.0, 1.0, -1.0, 0.0, //
                0.0, 0.0, 0.0, 0.0, 0.0, //
                0.0, 1.0, 0.0, 1.0, 0.0,
            ],
        ],
        biases: vec![-3.0, 0.0],
    };
    let output = Layer {
        weights: vec![vec![7.0, -2.0], vec![-1.0, 7.0], vec![-6.0, -6.0]],
        biases: vec![-3.0, -4.0, 3.0],
    };
    let labels = [0, 1, 7];
    // Draw your own digit: `#` is ink and `.` is paper. Keep five rows of five signs.
    let picture = [".###.", "....#", "...#.", "..#..", ".#..."];
    let p = output.forward(&hidden.forward(&pixels(&picture.concat())));
    for (label, p) in labels.iter().zip(&p) {
        println!("{}: {:.2} {}", label, p, "#".repeat((p * 30.0) as usize));
    }
}
