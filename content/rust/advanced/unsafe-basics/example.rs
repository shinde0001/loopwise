/// Gives the item in the middle of the list, without any check.
///
/// # Safety
///
/// The list must not be empty.
unsafe fn middle_unchecked(list: &[u32]) -> u32 {
    unsafe { *list.get_unchecked(list.len() / 2) }
}

fn middle(list: &[u32]) -> Option<u32> {
    if list.is_empty() {
        None
    } else {
        // SAFETY: the list is not empty, as we have just checked.
        Some(unsafe { middle_unchecked(list) })
    }
}

fn main() {
    println!("{:?}", middle(&[10, 20, 30, 40]));
    println!("{:?}", middle(&[7]));
    println!("{:?}", middle(&[]));
}
