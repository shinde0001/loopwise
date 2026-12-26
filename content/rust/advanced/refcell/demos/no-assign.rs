use std::rc::Rc;

struct Boat {
    delay: u32,
}

fn main() {
    let heron = Rc::new(Boat { delay: 0 });
    let copy = Rc::clone(&heron);
    copy.delay += 15;
    println!("{}", heron.delay);
}
