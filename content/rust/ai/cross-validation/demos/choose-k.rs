const DAYS: usize = 12;
const PARTS: usize = 4;

const X: [f32; DAYS] = [1.03, 1.41, 2.12, 2.42, 3.06, 3.68, 4.01, 4.36, 4.93, 5.23, 5.71, 6.12];
const Y: [f32; DAYS] = [3.3, 5.1, 7.6, 4.7, 4.6, 9.0, 9.5, 10.0, 10.5, 10.5, 13.7, 13.3];

fn predict(wanted: f32, k: usize, test_part: usize) -> f32 {
    let mut used = [false; DAYS];
    let mut sum = 0.0;
    for _ in 0..k {
        let mut best = DAYS;
        for i in 0..DAYS {
            if i % PARTS == test_part || used[i] {
                continue;
            }
            if best == DAYS || (X[i] - wanted).abs() < (X[best] - wanted).abs() {
                best = i;
            }
        }
        used[best] = true;
        sum += Y[best];
    }
    sum / k as f32
}

fn part_loss(k: usize, test_part: usize) -> f32 {
    let mut sum = 0.0;
    let mut count = 0;
    for i in 0..DAYS {
        if i % PARTS == test_part {
            let miss = predict(X[i], k, test_part) - Y[i];
            sum += miss * miss;
            count += 1;
        }
    }
    sum / count as f32
}

fn main() {
    for k in 1..=6 {
        let mut mean = 0.0;
        let mut smallest = part_loss(k, 0);
        let mut largest = smallest;
        for part in 0..PARTS {
            let loss = part_loss(k, part);
            mean += loss / PARTS as f32;
            smallest = smallest.min(loss);
            largest = largest.max(loss);
        }
        println!("k = {}: mean {:.2}, from {:.2} to {:.2}", k, mean, smallest, largest);
    }
}
