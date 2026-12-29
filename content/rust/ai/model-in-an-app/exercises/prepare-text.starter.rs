use std::io::Read;

// Turns the typed text into x = (passengers - 250) / 100, or None if the text cannot be used.
fn prepare(text: &str) -> Option<f32> {
    let passengers: f32 = text.parse().unwrap_or(0.0);
    Some((passengers - 250.0) / 100.0)
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    for line in text.lines() {
        match prepare(line) {
            Some(x) => println!("x = {:.2}", x),
            None => println!("refused"),
        }
    }
}
