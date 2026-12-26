fn first(list: &[u32]) -> Option<u32> {
    if list.is_empty() {
        return None;
    }
    // SAFETY: the list has at least one item, so place 0 exists.
    Some(unsafe { *list.get_unchecked(0) })
}

fn main() {
    println!("{:?}", first(&[450, 600]));
    println!("{:?}", first(&[]));
}
