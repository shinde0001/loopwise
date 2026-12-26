struct Ferry {
    name: String,
    capacity: u32,
}

struct FerryBuilder {
    capacity: u32,
}

struct NamedBuilder {
    name: String,
    capacity: u32,
}

impl FerryBuilder {
    fn new() -> FerryBuilder {
        FerryBuilder { capacity: 100 }
    }

    fn name(self, name: &str) -> NamedBuilder {
        NamedBuilder { name: String::from(name), capacity: self.capacity }
    }
}

impl NamedBuilder {
    fn capacity(mut self, capacity: u32) -> NamedBuilder {
        self.capacity = capacity;
        self
    }

    fn build(self) -> Ferry {
        Ferry { name: self.name, capacity: self.capacity }
    }
}

fn main() {
    let ferry = FerryBuilder::new().name("Heron").capacity(80).build();
    println!("{} holds {}", ferry.name, ferry.capacity);
}
