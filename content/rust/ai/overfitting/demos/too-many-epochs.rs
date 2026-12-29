const DAYS: usize = 12;
const INPUTS: usize = 10;

struct Lcg {
    seed: u32,
}

impl Lcg {
    fn next(&mut self) -> f32 {
        self.seed = self.seed.wrapping_mul(1103515245).wrapping_add(12345);
        ((self.seed >> 16) & 0x7fff) as f32 / 32768.0 - 0.5
    }
}

fn make_days(rng: &mut Lcg) -> (Vec<[f32; INPUTS]>, Vec<f32>) {
    let mut x = Vec::new();
    let mut y = Vec::new();
    for _ in 0..DAYS {
        let mut row = [0.0; INPUTS];
        for value in row.iter_mut() {
            *value = 2.0 * rng.next();
        }
        y.push(2.0 * row[0] + 1.0 + 2.0 * rng.next());
        x.push(row);
    }
    (x, y)
}

fn predict(x: &[f32; INPUTS], weights: &[f32; INPUTS], bias: f32) -> f32 {
    let mut z = bias;
    for j in 0..INPUTS {
        z += weights[j] * x[j];
    }
    z
}

fn loss(x: &[[f32; INPUTS]], y: &[f32], weights: &[f32; INPUTS], bias: f32) -> f32 {
    let mut sum = 0.0;
    for i in 0..x.len() {
        let miss = predict(&x[i], weights, bias) - y[i];
        sum += miss * miss;
    }
    sum / x.len() as f32
}

fn main() {
    let mut rng = Lcg { seed: 1 };
    let (train_x, train_y) = make_days(&mut rng);
    let (valid_x, valid_y) = make_days(&mut rng);
    let mut weights = [0.0; INPUTS];
    let mut bias = 0.0;
    for epoch in 0..=3000 {
        if [0, 10, 30, 100, 300, 1000, 3000].contains(&epoch) {
            println!(
                "epoch {:4}: training {:.3}, validation {:.3}",
                epoch,
                loss(&train_x, &train_y, &weights, bias),
                loss(&valid_x, &valid_y, &weights, bias)
            );
        }
        for i in 0..DAYS {
            let miss = predict(&train_x[i], &weights, bias) - train_y[i];
            for j in 0..INPUTS {
                weights[j] -= 0.05 * miss * train_x[i][j];
            }
            bias -= 0.05 * miss;
        }
    }
}
