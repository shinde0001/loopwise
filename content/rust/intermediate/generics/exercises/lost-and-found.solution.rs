use std::io;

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

    fn take(&mut self) -> Option<T> {
        self.items.pop()
    }

    fn count(&self) -> usize {
        self.items.len()
    }
}

fn main() {
    let mut things: Shelf<String> = Shelf::new();
    let mut keys: Shelf<u32> = Shelf::new();
    loop {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "end" {
            break;
        } else if parts[0] == "thing" && parts.len() == 2 {
            things.put(String::from(parts[1]));
        } else if parts[0] == "key" && parts.len() == 2 {
            keys.put(parts[1].parse().unwrap());
        } else if parts[0] == "take-thing" {
            match things.take() {
                Some(t) => println!("Here is your {}", t),
                None => println!("No things left"),
            }
        } else if parts[0] == "take-key" {
            match keys.take() {
                Some(k) => println!("Here is key {}", k),
                None => println!("No keys left"),
            }
        } else {
            println!("Unknown command");
        }
    }
    println!("Left: {} things, {} keys", things.count(), keys.count());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
