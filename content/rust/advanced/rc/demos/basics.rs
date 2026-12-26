use std::rc::Rc;

fn main() {
    let name = Rc::new(String::from("Heron"));
    let again = Rc::clone(&name);
    println!("{} and {}", name, again);
    println!("{} letters", name.len());
    println!("owners: {}", Rc::strong_count(&name));
}
