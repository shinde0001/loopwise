use std::io::BufRead;

trait Predict {
    fn predict(&self, passengers: f32) -> f32;
}

struct QueueModel {
    mean: f32,
    spread: f32,
    weight: f32,
    bias: f32,
}

impl Predict for QueueModel {
    fn predict(&self, passengers: f32) -> f32 {
        self.weight * (passengers - self.mean) / self.spread + self.bias
    }
}

// The way the office worked before the model: one place in the queue for every 30 passengers.
struct OldRule;

impl Predict for OldRule {
    fn predict(&self, passengers: f32) -> f32 {
        (passengers / 30.0).round()
    }
}

fn main() {
    let model = QueueModel { mean: 250.0, spread: 100.0, weight: 2.0, bias: 6.0 };
    println!("Type: model 300  or  rule 300");
    for line in std::io::stdin().lock().lines() {
        let line = line.unwrap();
        let mut words = line.split_whitespace();
        let (who, number) = (words.next(), words.next().and_then(|w| w.parse::<f32>().ok()));
        let predictor: &dyn Predict = match who {
            Some("model") => &model,
            Some("rule") => &OldRule,
            _ => {
                println!("start with model or rule");
                continue;
            }
        };
        match number {
            Some(n) => println!("queue {:.1}", predictor.predict(n)),
            None => println!("a number is missing"),
        }
    }
}
