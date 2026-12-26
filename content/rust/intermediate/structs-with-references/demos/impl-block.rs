struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

impl<'a> Departure<'a> {
    fn port(&self) -> &'a str {
        self.port
    }

    fn is_morning(&self) -> bool {
        self.time < "12:00"
    }
}

fn main() {
    let line = String::from("08:15,Ash Bay");
    let (time, port) = line.split_once(',').unwrap();
    let d = Departure { time, port };
    println!("{} {}", d.port(), d.is_morning());
}
