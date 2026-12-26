use std::cell::RefCell;

fn main() {
    let delay = RefCell::new(10);
    let reading = delay.borrow();
    println!("reading {}", *reading);
    *delay.borrow_mut() += 5;
    println!("done");
}
