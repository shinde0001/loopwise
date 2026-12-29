const X: [f32; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f32; 4] = [3.0, 5.0, 7.0, 9.0];
const DAYS: f32 = 4.0;

struct Model {
    weight: f32,
    bias: f32,
}

impl Model {
    fn loss(&self) -> f32 {
        let mut sum = 0.0;
        for i in 0..X.len() {
            let miss = self.weight * X[i] + self.bias - Y[i];
            sum += miss * miss;
        }
        sum / DAYS
    }

    fn take_step(&mut self, rate: f32) {
        let mut weight_slope = 0.0;
        let mut bias_slope = 0.0;
        for i in 0..X.len() {
            let miss = self.weight * X[i] + self.bias - Y[i];
            weight_slope += 2.0 * miss * X[i] / DAYS;
            bias_slope += 2.0 * miss / DAYS;
        }
        self.weight -= rate * weight_slope;
        self.bias -= rate * bias_slope;
    }
}

fn show(step: u32, model: &Model) {
    println!(
        "step {:>4}: weight {:.3} bias {:.3} loss {:.3}",
        step,
        model.weight,
        model.bias,
        model.loss()
    );
}

fn main() {
    let mut model = Model { weight: 0.0, bias: 0.0 };
    let mut next = 1;
    show(0, &model);
    for step in 1..=1000 {
        model.take_step(0.05);
        if step == next {
            show(step, &model);
            next *= 10;
        }
    }
}
