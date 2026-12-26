struct Labelled<T> {
    label: String,
    value: T,
}

impl<T> Labelled<T> {
    fn new(label: &str, value: T) -> Labelled<T> {
        Labelled { label: String::from(label), value }
    }

    fn value(&self) -> &T {
        &self.value
    }
}

fn main() {
    let wind = Labelled::new("Wind", 22);
    let next = Labelled::new("Next ferry", "Heron");
    let open = Labelled::new("Office open", true);
    println!("{}: {}", wind.label, wind.value());
    println!("{}: {}", next.label, next.value());
    println!("{}: {}", open.label, open.value());
}
