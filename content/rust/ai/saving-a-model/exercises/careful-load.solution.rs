use std::io::Read;

struct Model {
    mean: f32,
    spread: f32,
    weight: f32,
    bias: f32,
}

// Takes the next word, and checks that it is the label that the file must have here.
fn expect_label<'a>(words: &mut impl Iterator<Item = &'a str>, label: &str, problem: &str) -> Result<(), String> {
    if words.next() == Some(label) {
        Ok(())
    } else {
        Err(String::from(problem))
    }
}

// Takes the next word as a number.
fn next_number<'a>(words: &mut impl Iterator<Item = &'a str>) -> Result<f32, String> {
    words.next().and_then(|w| w.parse().ok()).ok_or_else(|| String::from("not complete"))
}

fn load(text: &str) -> Result<Model, String> {
    let mut words = text.split_whitespace();
    expect_label(&mut words, "queue-model", "not a model")?;
    let version = words.next().and_then(|w| w.parse::<u32>().ok()).ok_or_else(|| String::from("not a model"))?;
    if version != 1 {
        return Err(String::from("wrong version"));
    }
    expect_label(&mut words, "inputs", "wrong size")?;
    if next_number(&mut words).map_err(|_| String::from("wrong size"))? != 1.0 {
        return Err(String::from("wrong size"));
    }
    expect_label(&mut words, "scaling", "not complete")?;
    let mean = next_number(&mut words)?;
    let spread = next_number(&mut words)?;
    expect_label(&mut words, "line", "not complete")?;
    let weight = next_number(&mut words)?;
    let bias = next_number(&mut words)?;
    Ok(Model { mean, spread, weight, bias })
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
