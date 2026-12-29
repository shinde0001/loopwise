const DAYS: usize = 24;
const PARTS: usize = 4;

const FIRST_X: [f32; 12] = [1.03, 1.41, 2.12, 2.42, 3.06, 3.68, 4.01, 4.36, 4.93, 5.23, 5.71, 6.12];
const FIRST_Y: [f32; 12] = [3.3, 5.1, 7.6, 4.7, 4.6, 9.0, 9.5, 10.0, 10.5, 10.5, 13.7, 13.3];

fn predict(x: &[f32], y: &[f32], wanted: f32, k: usize, test_part: usize) -> f32 {
    let mut used = [false; DAYS];
    let mut sum = 0.0;
    for _ in 0..k {
        let mut best = DAYS;
        for i in 0..DAYS {
            if i % PARTS == test_part || used[i] {
                continue;
            }
            if best == DAYS || (x[i] - wanted).abs() < (x[best] - wanted).abs() {
                best = i;
            }
        }
        used[best] = true;
        sum += y[best];
    }
    sum / k as f32
}

fn part_loss(x: &[f32], y: &[f32], k: usize, test_part: usize) -> f32 {
    let mut sum = 0.0;
    let mut count = 0;
    for i in 0..DAYS {
        if i % PARTS == test_part {
            let miss = predict(x, y, x[i], k, test_part) - y[i];
            sum += miss * miss;
            count += 1;
        }
    }
    sum / count as f32
}

fn main() {
    let mut x = Vec::new();
    let mut y = Vec::new();
    for i in 0..DAYS {
        x.push(FIRST_X[i / 2]);
        y.push(FIRST_Y[i / 2]);
    }
    let mut mean = 0.0;
    for part in 0..PARTS {
        mean += part_loss(&x, &y, 1, part) / PARTS as f32;
    }
    println!("every day stored twice, k = 1: mean loss {:.2}", mean);
}
