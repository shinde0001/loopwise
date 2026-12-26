struct Booking {
    passenger: String,
    from: String,
    to: String,
    bikes: u32,
}

struct BookingBuilder {
    passenger: Option<String>,
    from: String,
    to: Option<String>,
    bikes: u32,
}

impl BookingBuilder {
    fn new() -> BookingBuilder {
        BookingBuilder { passenger: None, from: String::from("North Pier"), to: None, bikes: 0 }
    }

    fn passenger(mut self, name: &str) -> BookingBuilder {
        self.passenger = Some(String::from(name));
        self
    }

    fn to(mut self, port: &str) -> BookingBuilder {
        self.to = Some(String::from(port));
        self
    }

    fn bikes(mut self, bikes: u32) -> BookingBuilder {
        self.bikes = bikes;
        self
    }

    fn build(self) -> Result<Booking, String> {
        let passenger = self.passenger.ok_or(String::from("a booking needs a passenger"))?;
        let to = self.to.ok_or(String::from("a booking needs a destination"))?;
        if to == self.from {
            return Err(String::from("from and to are the same port"));
        }
        Ok(Booking { passenger, from: self.from, to, bikes: self.bikes })
    }
}

fn main() {
    let ok = BookingBuilder::new().passenger("Ana").to("Ash Bay").bikes(2).build();
    let missing = BookingBuilder::new().passenger("Ben").build();
    let same = BookingBuilder::new().passenger("Cy").to("North Pier").build();
    for result in [ok, missing, same] {
        match result {
            Ok(b) => println!("{}: {} to {}, {} bikes", b.passenger, b.from, b.to, b.bikes),
            Err(message) => println!("Refused: {}", message),
        }
    }
}
