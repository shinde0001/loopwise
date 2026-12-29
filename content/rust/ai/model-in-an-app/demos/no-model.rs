use std::fs;

struct Model {
    version: u32,
    weight: f32,
    bias: f32,
}

fn load(name: &str) -> Option<Model> {
    let text = fs::read_to_string(name).ok()?;
    let mut words = text.split_whitespace();
    let version: u32 = words.next()?.parse().ok()?;
    let weight: f32 = words.next()?.parse().ok()?;
    let bias: f32 = words.next()?.parse().ok()?;
    if version == 1 {
        Some(Model { version, weight, bias })
    } else {
        None
    }
}

fn main() {
    let model = load("not-there.model");
    for day in 1..=2 {
        match &model {
            Some(m) => println!("day {}: plan for a queue of {} (model {})", day, m.weight * 3.0 + m.bias, m.version),
            None => println!("day {}: no model, the plan goes to a person", day),
        }
    }
}
