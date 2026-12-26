use std::rc::Rc;

fn main() {
    let a = Rc::new(vec![1, 2, 3]);
    let b = Rc::clone(&a);
    let c = Rc::new(vec![1, 2, 3]);
    println!("a and b are the same value: {}", Rc::ptr_eq(&a, &b));
    println!("a and c are the same value: {}", Rc::ptr_eq(&a, &c));
    println!("a equals c: {}", a == c);
}
