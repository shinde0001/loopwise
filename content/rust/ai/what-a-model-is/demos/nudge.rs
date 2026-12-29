struct Model {
    weight: f32,
    bias: f32,
}

impl Model {
    // Using the model only looks at it: &self.
    fn predict(&self, x: f32) -> f32 {
        self.weight * x + self.bias
    }

    // Training changes the numbers: &mut self.
    fn nudge(&mut self, weight_step: f32, bias_step: f32) {
        self.weight += weight_step;
        self.bias += bias_step;
    }
}

fn main() {
    let mut model = Model { weight: 0.0, bias: 0.0 };
    println!("before: {:.1}", model.predict(3.0));
    model.nudge(2.0, 1.0);
    println!("after:  {:.1}", model.predict(3.0));
}
