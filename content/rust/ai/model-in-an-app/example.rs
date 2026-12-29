use std::fs::{self, OpenOptions};
use std::io::Write;

struct Model {
    version: u32,
    mean: f32,
    spread: f32,
    weight: f32,
    bias: f32,
    lowest: f32,
    highest: f32,
}

enum Decision {
    Plan,
    AskPerson,
}

fn load(name: &str) -> Option<Model> {
    let text = fs::read_to_string(name).ok()?;
    let mut words = text.split_whitespace();
    if words.next()? != "queue-model" {
        return None;
    }
    let version: u32 = words.next()?.parse().ok()?;
    let mut n = [0.0_f32; 6];
    for slot in n.iter_mut() {
        *slot = words.next()?.parse().ok()?;
    }
    let m = Model { version, mean: n[0], spread: n[1], weight: n[2], bias: n[3], lowest: n[4], highest: n[5] };
    if m.version == 1 && m.spread > 0.0 {
        Some(m)
    } else {
        None
    }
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

fn decide(queue: f32) -> Decision {
    if queue >= 0.0 && queue <= 12.0 {
        Decision::Plan
    } else {
        Decision::AskPerson
    }
}

fn handle(m: &Model, text: &str, log: &mut impl Write) -> std::io::Result<()> {
    let x = match prepare(m, text) {
        Some(x) => x,
        None => {
            println!("A person decides.");
            return writeln!(log, "model {}, input \"{}\", refused", m.version, text);
        }
    };
    let queue = predict(m, x);
    match decide(queue) {
        Decision::Plan => {
            println!("Plan for a queue of {:.0}.", queue);
            writeln!(log, "model {}, input \"{}\", p {:.2}, plan", m.version, text, queue)
        }
        Decision::AskPerson => {
            println!("A person decides.");
            writeln!(log, "model {}, input \"{}\", p {:.2}, person", m.version, text, queue)
        }
    }
}

fn main() {
    fs::write("queue.model", "queue-model 1\n250 100\n2 6\n100 400\n").expect("the model file could not be written");
    let m = match load("queue.model") {
        Some(m) => m,
        None => {
            println!("No model today. A person decides.");
            return;
        }
    };
    let mut log = OpenOptions::new().create(true).append(true).open("app.log").expect("the log could not be opened");
    for text in ["300", "3OO", "4000"] {
        handle(&m, text, &mut log).expect("the log could not be written");
    }

    println!("--- the log ---");
    print!("{}", fs::read_to_string("app.log").expect("the log could not be read"));
}
