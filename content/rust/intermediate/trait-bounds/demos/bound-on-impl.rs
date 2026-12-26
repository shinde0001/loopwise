use std::fmt::Display;

struct Shelf<T> {
    items: Vec<T>,
}

impl<T> Shelf<T> {
    fn count(&self) -> usize {
        self.items.len()
    }
}

impl<T: Display> Shelf<T> {
    fn show(&self) {
        for item in &self.items {
            println!("* {}", item);
        }
    }
}

fn main() {
    let lost = Shelf { items: vec!["hat", "scarf"] };
    println!("{} items", lost.count());
    lost.show();
}
