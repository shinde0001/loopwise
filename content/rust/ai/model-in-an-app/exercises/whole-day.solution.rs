use std::io::Read;

fn prepare(text: &str) -> Option<f32> {
    let passengers: f32 = text.parse().ok()?;
    if passengers >= 100.0 && passengers <= 400.0 {
        Some((passengers - 250.0) / 100.0)
    } else {
        None
    }
}

// Handles one request: prints one line and gives back the queue, or None if a person decides.
fn handle(number: usize, text: &str) -> Option<f32> {
    let x = match prepare(text) {
        Some(x) => x,
        None => {
            println!("{}: \"{}\" person", number, text);
            return None;
        }
    };
    let queue = 2.0 * x + 6.0;
    println!("{}: \"{}\" plan {:.1}", number, text, queue);
    Some(queue)
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut requests = 0;
    let mut person = 0;
    let mut total = 0.0;
    for line in text.lines() {
        requests += 1;
        match handle(requests, line) {
            Some(queue) => total += queue,
            None => person += 1,
        }
    }
    println!("requests {}, person {}, queue {:.1}", requests, person, total);
}
