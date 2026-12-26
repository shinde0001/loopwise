struct Shelf<T> {
    items: Vec<T>,
}

impl<T> Shelf<T> {
    fn new() -> Shelf<T> {
        Shelf { items: Vec::new() }
    }

    fn put(&mut self, item: T) {
        self.items.push(item);
    }

    fn count(&self) -> usize {
        self.items.len()
    }
}

fn main() {
    let mut lost = Shelf::new();
    lost.put(String::from("umbrella"));
    lost.put(String::from("scarf"));
    println!("{} lost items", lost.count());
}
