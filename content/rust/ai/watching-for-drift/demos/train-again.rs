struct Line {
    weight: f32,
    bias: f32,
}

fn loss(m: &Line, x: &[f32], y: &[f32]) -> f32 {
    let mut sum = 0.0;
    for (x, y) in x.iter().zip(y) {
        let error = m.weight * x + m.bias - y;
        sum += error * error;
    }
    sum / x.len() as f32
}

fn fit(x: &[f32], y: &[f32]) -> Line {
    let n = x.len() as f32;
    let mut m = Line { weight: 0.0, bias: 0.0 };
    for _ in 0..2000 {
        let mut slope_w = 0.0;
        let mut slope_b = 0.0;
        for (x, y) in x.iter().zip(y) {
            let error = m.weight * x + m.bias - y;
            slope_w += 2.0 * error * x / n;
            slope_b += 2.0 * error / n;
        }
        m.weight -= 0.05 * slope_w;
        m.bias -= 0.05 * slope_b;
    }
    m
}

fn main() {
    // New days, with the right answers. The last two are kept back for the test.
    let x = [1.0, 2.0, 3.0, 4.0, 1.5, 3.5];
    let y = [2.2, 2.9, 4.1, 4.9, 2.4, 4.6];
    let old = Line { weight: 2.0, bias: 1.0 };
    let fresh = fit(&x[..4], &y[..4]);
    let old_loss = loss(&old, &x[4..], &y[4..]);
    let new_loss = loss(&fresh, &x[4..], &y[4..]);
    println!("old model: p = {:.2} * x + {:.2}, loss on new days {:.2}", old.weight, old.bias, old_loss);
    println!("new model: p = {:.2} * x + {:.2}, loss on new days {:.2}", fresh.weight, fresh.bias, new_loss);
    println!("{}", if new_loss < old_loss { "use the new one, keep the old file" } else { "keep the old one" });
}
