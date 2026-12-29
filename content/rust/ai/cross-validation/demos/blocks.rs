const DAYS: usize = 12;
const PARTS: usize = 4;

const X: [f32; DAYS] = [1.03, 1.41, 2.12, 2.42, 3.06, 3.68, 4.01, 4.36, 4.93, 5.23, 5.71, 6.12];
const Y: [f32; DAYS] = [3.3, 5.1, 7.6, 4.7, 4.6, 9.0, 9.5, 10.0, 10.5, 10.5, 13.7, 13.3];

fn part_of(i: usize, blocks: bool) -> usize {
    if blocks {
        i / (DAYS / PARTS)
    } else {
        i % PARTS
    }
}

fn predict(wanted: f32, k: usize, test_part: usize, blocks: bool) -> f32 {
    let mut used = [false; DAYS];
    let mut sum = 0.0;
    for _ in 0..k {
        let mut best = DAYS;
        for i in 0..DAYS {
            if part_of(i, blocks) == test_part || used[i] {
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

fn part_loss(k: usize, test_part: usize, blocks: bool) -> f32 {
    let mut sum = 0.0;
    let mut count = 0;
    for i in 0..DAYS {
        if part_of(i, blocks) == test_part {
            let miss = predict(X[i], k, test_part, blocks) - Y[i];
            sum += miss * miss;
            count += 1;
        }
    }
    sum / count as f32
}

fn main() {
    for blocks in [false, true] {
        let mut mean = 0.0;
        for part in 0..PARTS {
            mean += part_loss(3, part, blocks) / PARTS as f32;
        }
        let name = if blocks { "cut into blocks " } else { "dealt like cards" };
        println!("{}: mean loss {:.2}", name, mean);
    }
}
