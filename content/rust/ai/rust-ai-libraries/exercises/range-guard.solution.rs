use std::io::BufRead;

trait Predict {
    fn predict(&self, passengers: f32) -> Option<f32>;
}

struct QueueModel {
    mean: f32,
    spread: f32,
    weight: f32,
    bias: f32,
}

impl Predict for QueueModel {
    fn predict(&self, passengers: f32) -> Option<f32> {
        Some(self.weight * (passengers - self.mean) / self.spread + self.bias)
    }
}

struct Capped {
    inner: Box<dyn Predict>,
    lowest: f32,
    highest: f32,
}

impl Predict for Capped {
    fn predict(&self, passengers: f32) -> Option<f32> {
        if passengers >= self.lowest && passengers <= self.highest {
            self.inner.predict(passengers)
        } else {
            None
        }
    }
}

fn main() {
    let model = Capped {
        inner: Box::new(QueueModel { mean: 250.0, spread: 100.0, weight: 2.0, bias: 6.0 }),
        lowest: 100.0,
        highest: 400.0,
    };
    for line in std::io::stdin().lock().lines() {
        let line = line.unwrap();
        match line.trim().parse::<f32>().ok().and_then(|p| model.predict(p)) {
            Some(queue) => println!("queue {:.1}", queue),
            None => println!("a person decides"),
        }
    }
}
