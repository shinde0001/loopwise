use std::rc::Rc;

struct Boat {
    name: String,
}

fn main() {
    let heron = Rc::new(Boat { name: String::from("Heron") });
    let mut ports: Vec<(String, Rc<Boat>)> = Vec::new();
    ports.push((String::from("Ash Bay"), Rc::clone(&heron)));
    ports.push((String::from("Old Mill"), Rc::clone(&heron)));
    println!("{} is shared by {} ports", heron.name, Rc::strong_count(&heron) - 1);
    ports.pop();
    println!("{} is shared by {} port", heron.name, Rc::strong_count(&heron) - 1);
}
