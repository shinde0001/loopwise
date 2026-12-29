use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<f32> = text.split_whitespace().map(|t| t.parse().unwrap()).collect();
    let (old_w, old_b, new_w, new_b) = (numbers[0], numbers[1], numbers[2], numbers[3]);
    let days = &numbers[4..];
    if days.is_empty() {
        println!("no days, keep the old model");
        return;
    }
    let n = (days.len() / 2) as f32;
    let mut old_loss = 0.0;
    let mut new_loss = 0.0;
    for pair in days.chunks(2) {
        let (x, y) = (pair[0], pair[1]);
        let error = old_w * x + old_b - y;
        old_loss += error * error / n;
        let error = new_w * x + new_b - y;
        new_loss += error * error / n;
    }
    let verdict = if new_loss < old_loss { "use the new model" } else { "keep the old model" };
    println!("old {:.2}, new {:.2}: {}", old_loss, new_loss, verdict);
}
