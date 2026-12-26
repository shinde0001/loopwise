struct Ferry {
    name: String,
    capacity: u32,
    home: String,
}

struct FerryBuilder {
    name: Option<String>,
    capacity: u32,
    home: String,
}

impl FerryBuilder {
    fn new() -> FerryBuilder {
        FerryBuilder { name: None, capacity: 100, home: String::from("North Pier") }
    }

    fn name(mut self, name: &str) -> FerryBuilder {
        self.name = Some(String::from(name));
        self
    }

    fn capacity(mut self, capacity: u32) -> FerryBuilder {
        self.capacity = capacity;
        self
    }

    fn home(mut self, home: &str) -> FerryBuilder {
        self.home = String::from(home);
        self
    }

    fn build(self) -> Result<Ferry, String> {
        let name = match self.name {
            Some(name) => name,
            None => return Err(String::from("a ferry needs a name")),
        };
        if self.capacity == 0 || self.capacity > 500 {
            return Err(format!("capacity {} is not from 1 to 500", self.capacity));
        }
        Ok(Ferry { name, capacity: self.capacity, home: self.home })
    }
}

fn main() {
    let heron = FerryBuilder::new().name("Heron").capacity(120).home("Old Mill").build();
    let nameless = FerryBuilder::new().capacity(80).build();
    let giant = FerryBuilder::new().name("Giant").capacity(900).build();
    for result in [heron, nameless, giant] {
        match result {
            Ok(ferry) => println!("{} holds {}, home port {}", ferry.name, ferry.capacity, ferry.home),
            Err(message) => println!("Refused: {}", message),
        }
    }
}
