struct Ferry {
    name: String,
    capacity: u32,
}

struct Template {
    capacity: u32,
}

impl Template {
    fn capacity(&mut self, capacity: u32) -> &mut Template {
        self.capacity = capacity;
        self
    }

    fn build(&self, name: &str) -> Ferry {
        Ferry { name: String::from(name), capacity: self.capacity }
    }
}

fn main() {
    let mut template = Template { capacity: 100 };
    template.capacity(80);
    for name in ["Heron", "Swan"] {
        let ferry = template.build(name);
        println!("{} holds {}", ferry.name, ferry.capacity);
    }
}
