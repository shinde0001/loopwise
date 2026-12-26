/// # Safety
///
/// Only for types where all bytes zero is a valid value.
unsafe trait ZeroIsValid {}

unsafe impl ZeroIsValid for u32 {}
unsafe impl ZeroIsValid for bool {}

fn zero<T: ZeroIsValid + Default>() -> T {
    T::default()
}

fn main() {
    let a: u32 = zero();
    let b: bool = zero();
    println!("{} {}", a, b);
}
