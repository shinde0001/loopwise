use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let weight: f32 = text.trim().parse().unwrap();

    // The first version of the save function: two digits after the point.
    let saved = format!("{:.2}", weight);
    let back: f32 = saved.parse().unwrap();
    let verdict = if back == weight { "the same" } else { "not the same" };
    println!("saved as {}, {}", saved, verdict);
}
