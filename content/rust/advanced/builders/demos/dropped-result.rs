struct Ferry {
    name: String,
}

struct FerryBuilder {
    name: String,
}

impl FerryBuilder {
    fn name(mut self, name: &str) -> FerryBuilder {
        self.name = String::from(name);
        self
    }

    fn build(self) -> Ferry {
        Ferry { name: self.name }
    }
}

fn main() {
    let builder = FerryBuilder { name: String::new() };
    builder.name("Heron");
    let ferry = builder.build();
    println!("{}", ferry.name);
}
