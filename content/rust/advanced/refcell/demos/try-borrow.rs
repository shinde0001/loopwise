use std::cell::RefCell;

fn main() {
    let delay = RefCell::new(10);
    let reading = delay.borrow();
    match delay.try_borrow_mut() {
        Ok(mut change) => *change += 5,
        Err(_) => println!("busy: someone is reading {}", *reading),
    }
    drop(reading);
    match delay.try_borrow_mut() {
        Ok(mut change) => {
            *change += 5;
            println!("changed to {}", *change);
        }
        Err(_) => println!("busy"),
    }
    println!("end");
}
