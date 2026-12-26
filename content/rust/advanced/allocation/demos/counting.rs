// file: main.rs
mod counter;

#[global_allocator]
static COUNTING: counter::Counting = counter::Counting;

fn main() {
    let before = counter::asks();
    let mut grown: Vec<u32> = Vec::new();
    for i in 0..1000 {
        grown.push(i);
    }
    let middle = counter::asks();
    let mut planned: Vec<u32> = Vec::with_capacity(1000);
    for i in 0..1000 {
        planned.push(i);
    }
    let after = counter::asks();
    println!("Vec::new, 1000 pushes: {} asks", middle - before);
    println!("with_capacity(1000):   {} ask", after - middle);
}

// file: counter.rs
use std::alloc::{GlobalAlloc, Layout, System};
use std::sync::atomic::{AtomicUsize, Ordering};

pub struct Counting;

static ASKS: AtomicUsize = AtomicUsize::new(0);

unsafe impl GlobalAlloc for Counting {
    unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
        ASKS.fetch_add(1, Ordering::Relaxed);
        unsafe { System.alloc(layout) }
    }

    unsafe fn dealloc(&self, ptr: *mut u8, layout: Layout) {
        unsafe { System.dealloc(ptr, layout) }
    }
}

pub fn asks() -> usize {
    ASKS.load(Ordering::Relaxed)
}
