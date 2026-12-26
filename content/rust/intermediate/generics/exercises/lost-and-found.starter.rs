use std::io;

struct ThingShelf {
    items: Vec<String>,
}

impl ThingShelf {
    fn new() -> ThingShelf {
        ThingShelf { items: Vec::new() }
    }

    fn put(&mut self, item: String) {
        self.items.push(item);
    }

    fn take(&mut self) -> Option<String> {
        self.items.pop()
    }

    fn count(&self) -> usize {
        self.items.len()
    }
}

fn main() {
    let mut things = ThingShelf::new();
    loop {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "end" {
            break;
        } else if parts[0] == "thing" && parts.len() == 2 {
            things.put(String::from(parts[1]));
        } else if parts[0] == "take-thing" {
            match things.take() {
                Some(t) => println!("Here is your {}", t),
                None => println!("No things left"),
            }
        } else {
            println!("Unknown command");
        }
    }
    println!("Left: {} things", things.count());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
