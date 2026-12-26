use std::cell::RefCell;

fn main() {
    let delay = RefCell::new(10);
    let now = *delay.borrow();
    if now > 5 {
        *delay.borrow_mut() = 0;
    }
    println!("{}", delay.borrow());
    if *delay.borrow() == 0 {
        *delay.borrow_mut() = 1;
    }
    println!("{}", delay.borrow());
}
