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
    let pictures = [
        [".###.", "#...#", "#...#", "#...#", ".###."],
        ["..#..", ".##..", "..#..", "..#..", ".###."],
        ["#####", "....#", "...#.", "..#..", "..#.."],
    ];
    for picture in pictures {
        let x = pixels(&picture.concat());
        let middle = hidden.forward(&x);
        let p = output.forward(&middle);
        let mut best = 0;
        for i in 1..p.len() {
            if p[i] > p[best] {
                best = i;
            }
        }
        println!(
            "hidden {:.2} {:.2} | p {:.2} {:.2} {:.2} | it is a {}",
            middle[0], middle[1], p[0], p[1], p[2], labels[best]
        );
    }
}
