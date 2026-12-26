struct Ferry {
    name: String,
    crossings: u32,
}

impl Ferry {
    fn retire(self) -> String {
        format!("{} retired after {} crossings", self.name, self.crossings)
    }
}

fn main() {
    let old = Ferry { name: String::from("Old Ferry"), crossings: 9120 };
    let note = old.retire();
    println!("{}", note);
    println!("Next trip: {}", old.name);
}
