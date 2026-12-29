use std::io::BufRead;

struct Model {
    mean: f32,
    spread: f32,
    weight: f32,
    bias: f32,
    lowest: f32,
    highest: f32,
}

fn prepare(m: &Model, text: &str) -> Option<f32> {
    let passengers: f32 = text.parse().ok()?;
    if passengers >= m.lowest && passengers <= m.highest {
        Some((passengers - m.mean) / m.spread)
    } else {
        None
    }
}

fn predict(m: &Model, x: f32) -> f32 {
    m.weight * x + m.bias
}

fn main() {
    let m = Model { mean: 250.0, spread: 100.0, weight: 2.0, bias: 6.0, lowest: 100.0, highest: 400.0 };
    let mut asked = 0;
    let mut refused = 0;
    println!("Passengers expected, one number per line:");
    for line in std::io::stdin().lock().lines() {
        let text = line.unwrap();
        asked += 1;
        match prepare(&m, &text) {
            Some(x) => println!("plan for a queue of {:.1}", predict(&m, x)),
            None => {
                refused += 1;
                println!("a person decides");
            }
        }
    }
    println!("asked {}, refused {}", asked, refused);
}
