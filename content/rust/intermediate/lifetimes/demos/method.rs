struct Ferry {
    name: String,
    home: String,
}

impl Ferry {
    fn label(&self, _style: &str) -> &str {
        &self.name
    }
}

fn main() {
    let heron = Ferry { name: String::from("Heron"), home: String::from("Ash Bay") };
    println!("{} from {}", heron.label("bold"), heron.home);
}
