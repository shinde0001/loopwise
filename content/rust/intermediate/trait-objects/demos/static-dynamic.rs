trait Report {
    fn summary(&self) -> String;
}

struct Delay {
    minutes: u32,
}

struct Weather {
    wind: u32,
}

impl Report for Delay {
    fn summary(&self) -> String {
        format!("{} minutes late", self.minutes)
    }
}

impl Report for Weather {
    fn summary(&self) -> String {
        format!("Wind {} km/h", self.wind)
    }
}

fn print_static<T: Report>(item: &T) {
    println!("static: {}", item.summary());
}

fn print_dynamic(item: &dyn Report) {
    println!("dynamic: {}", item.summary());
}

fn main() {
    let late = Delay { minutes: 15 };
    let wind = Weather { wind: 22 };
    print_static(&late);
    print_static(&wind);
    print_dynamic(&late);
    print_dynamic(&wind);
}
