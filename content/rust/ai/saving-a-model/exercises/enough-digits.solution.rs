use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let weight: f32 = text.trim().parse().unwrap();

    // The text must read back as exactly the same f32.
    let saved = format!("{}", weight);
    let back: f32 = saved.parse().unwrap();
    let verdict = if back == weight { "the same" } else { "not the same" };
    println!("saved as {}, {}", saved, verdict);
}
