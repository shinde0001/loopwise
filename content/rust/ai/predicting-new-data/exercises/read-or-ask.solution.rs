use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<f32> = text.split_whitespace().map(|w| w.parse().unwrap()).collect();
    let threshold = numbers[0];
    let p = &numbers[1..4];
    let digit_at = [0, 1, 7];

    let mut best = 0;
    for k in 1..3 {
        if p[k] > p[best] {
            best = k;
        }
    }
    if p[best] >= threshold {
        println!("read as {}", digit_at[best]);
    } else {
        println!("a person looks at it");
    }
}
