use std::rc::Rc;

fn main() {
    let heron = Rc::new(String::from("Heron"));
    println!("start: {}", Rc::strong_count(&heron));
    {
        let ash_bay = Rc::clone(&heron);
        println!("inside: {} ({})", Rc::strong_count(&heron), ash_bay);
    }
    println!("after the block: {}", Rc::strong_count(&heron));
    let old_mill = Rc::clone(&heron);
    drop(old_mill);
    println!("after drop: {}", Rc::strong_count(&heron));
}
