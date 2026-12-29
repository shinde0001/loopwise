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
        let x = (passengers - self.mean) / self.spread;
        self.weight * x + self.bias
    }
}

fn plan(model: &dyn Predict, passengers: f32) -> String {
    let queue = model.predict(passengers);
    if queue >= 0.0 && queue <= 12.0 {
        format!("{} passengers: queue {:.1}", passengers, queue)
    } else {
        format!("{} passengers: a person decides", passengers)
    }
}

fn main() {
    let model = QueueModel { mean: 250.0, spread: 100.0, weight: 2.0, bias: 6.0 };
    for passengers in [300.0, 180.0, 4000.0] {
        println!("{}", plan(&model, passengers));
    }
}
