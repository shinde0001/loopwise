fn main() {
    let texts = ["120", "", "-5", "88", "x", "110", "500"];
    let mut kept: Vec<i64> = Vec::new();
    let mut dropped = 0;
    for text in texts {
        match text.parse::<i64>() {
            Ok(n) if (0..=400).contains(&n) => kept.push(n),
            _ => dropped += 1,
        }
    }
    println!("kept {:?}", kept);
    println!("dropped {}", dropped);
}
