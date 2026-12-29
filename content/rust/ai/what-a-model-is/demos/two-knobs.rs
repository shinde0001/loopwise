struct Model {
    weight: f32,
    bias: f32,
}

fn predict(m: &Model, x: f32) -> f32 {
    m.weight * x + m.bias
}

fn main() {
    let settings = [
        Model { weight: 0.0, bias: 0.0 },
        Model { weight: 1.0, bias: 2.0 },
        Model { weight: 2.0, bias: 1.0 },
    ];
    for m in &settings {
        let p = predict(m, 3.0);
        println!("weight {:.1}, bias {:.1}: {:.1} people", m.weight, m.bias, p);
    }
}
