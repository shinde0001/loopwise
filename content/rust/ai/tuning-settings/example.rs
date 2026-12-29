struct Day {
    x: f32,
    y: f32,
}

struct Line {
    weight: f32,
    bias: f32,
}

const TRAIN: [Day; 4] = [Day { x: 1.0, y: 3.4 }, Day { x: 2.0, y: 4.7 }, Day { x: 3.0, y: 7.3 }, Day { x: 4.0, y: 8.8 }];
const VALIDATION: [Day; 2] = [Day { x: 1.5, y: 4.1 }, Day { x: 3.5, y: 7.9 }];
const TEST: [Day; 2] = [Day { x: 2.5, y: 6.2 }, Day { x: 4.5, y: 9.8 }];

fn loss(m: &Line, days: &[Day]) -> f32 {
    let mut sum = 0.0;
    for day in days {
        let error = m.weight * day.x + m.bias - day.y;
        sum += error * error;
    }
    sum / days.len() as f32
}

fn fit(rate: f32, epochs: u32) -> Line {
    let mut m = Line { weight: 0.0, bias: 0.0 };
    let n = TRAIN.len() as f32;
    for _ in 0..epochs {
        let mut slope_w = 0.0;
        let mut slope_b = 0.0;
        for day in &TRAIN {
            let error = m.weight * day.x + m.bias - day.y;
            slope_w += 2.0 * error * day.x / n;
            slope_b += 2.0 * error / n;
        }
        m.weight -= rate * slope_w;
        m.bias -= rate * slope_b;
    }
    m
}

fn main() {
    let rates = [0.001, 0.01, 0.1, 0.2];
    let epochs = [20, 200];
    let mut best = Line { weight: 0.0, bias: 0.0 };
    let mut best_loss = f32::INFINITY;
    for rate in rates {
        for epoch in epochs {
            let m = fit(rate, epoch);
            let v = loss(&m, &VALIDATION);
            print!("rate {:.3}, {:3} epochs: validation loss ", rate, epoch);
            if v < 1000.0 {
                println!("{:.3}", v);
            } else {
                println!("too large");
            }
            if v < best_loss {
                best_loss = v;
                best = m;
            }
        }
    }
    println!("chosen: p = {:.2} * x + {:.2}", best.weight, best.bias);
    println!("test loss, once: {:.3}", loss(&best, &TEST));
}
