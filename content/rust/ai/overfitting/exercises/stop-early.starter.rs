use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut words = text.split_whitespace();
    let patience: usize = words.next().unwrap().parse().unwrap();
    let n: usize = words.next().unwrap().parse().unwrap();
    let mut losses: Vec<f32> = Vec::new();
    for _ in 0..n {
        losses.push(words.next().unwrap().parse().unwrap());
    }

    // This version never stops. Stop when `patience` epochs in a row brought no new best.
    let mut best = 0;
    let mut last = 0;
    for i in 0..n {
        last = i;
        if losses[i] < losses[best] {
            best = i;
        }
    }
    let _ = patience;
    println!("Stop after epoch {}, best epoch {}: {:.2}", last + 1, best + 1, losses[best]);
}
