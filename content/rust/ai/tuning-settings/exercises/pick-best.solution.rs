use std::io::Read;

// Gives the place of the smallest real loss, or None if there is none.
fn pick_best(losses: &[f32]) -> Option<usize> {
    let mut best: Option<usize> = None;
    for i in 0..losses.len() {
        if !losses[i].is_finite() {
            continue;
        }
        match best {
            None => best = Some(i),
            Some(b) => {
                if losses[i] < losses[b] {
                    best = Some(i);
                }
            }
        }
    }
    best
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let losses: Vec<f32> = text.split_whitespace().take(20).map(|w| w.parse().unwrap()).collect();
    match pick_best(&losses) {
        Some(best) => println!("setting {}, loss {:.2}", best + 1, losses[best]),
        None => println!("no usable setting"),
    }
}
