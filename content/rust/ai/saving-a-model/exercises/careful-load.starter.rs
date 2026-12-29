use std::io::Read;

struct Model {
    mean: f32,
    spread: f32,
    weight: f32,
    bias: f32,
}

// The text has the words: queue-model VERSION inputs N scaling MEAN SPREAD line WEIGHT BIAS
fn load(text: &str) -> Result<Model, String> {
    let words: Vec<&str> = text.split_whitespace().collect();
    if words.first() != Some(&"queue-model") {
        return Err(String::from("not a model"));
    }
    // Only the first word is checked so far. Check the version, the size and the numbers too.
    let number = |place: usize| -> f32 { words.get(place).and_then(|w| w.parse().ok()).unwrap_or(0.0) };
    Ok(Model { mean: number(5), spread: number(6), weight: number(8), bias: number(9) })
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    match load(&text) {
        Ok(m) => {
            let x = (300.0 - m.mean) / m.spread;
            println!("300 passengers: {:.1} queue", m.weight * x + m.bias);
        }
        Err(reason) => println!("refused: {}", reason),
    }
}
