struct Model {
    weight: f32,
    bias: f32,
}

impl Model {
    fn predict(&self, x: f32) -> f32 {
        self.weight * x + self.bias
    }
}

fn main() {
    let settings = [
        Model { weight: 0.0, bias: 0.0 },
        Model { weight: 1.0, bias: 2.0 },
        Model { weight: 2.0, bias: 1.0 },
    ];
    println!("weight bias |  x=1  x=2  x=3  x=4");
    for m in &settings {
        print!("{:>6.1} {:>4.1} |", m.weight, m.bias);
        for x in 1..=4 {
            print!(" {:>4.1}", m.predict(x as f32));
        }
        println!();
    }
    println!("size of one model: {} bytes", std::mem::size_of::<Model>());
}
