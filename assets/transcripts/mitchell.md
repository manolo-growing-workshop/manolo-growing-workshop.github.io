**Rupert Mitchell**
*00:00*
Hello, I'm Rupert Mitchell. I was invited here because of I wrote self-expanding neural networks a while ago on topic growing neural networks. And so this was mentioned in the email, so I thought I showed I will talk about this and also the stuff that we're doing right now based on this, which is continual learning, which I very fortunately saw earlier in the slide in the introduction.

*00:19*
So that's neat So and then where am I? I'm at TU Darmstadt in Germany. Almost the same country, but they speak a different language.

*00:27*
I my French is terrible, my German is getting better I'm from England. And I've also recently joined Conduit, which is a brain machine interface company in San Francisco where I'm doing machine learning stuff. So right now I'm sort of in the academia and also industry.

*00:45*
So let me just start a timer so I make sure I don't run over completely. So why did I write this paper? So when I was finishing my undergrad, I was looking at all of the huge amount of networks we have.

*01:02*
So this is a diagram 2016 maybe updated to 2019. So L was not there yet. And I was very annoyed with the fact I had to choose the number of, I had to choose the size of my network, the number of layers.

*01:13*
the width of the layers. This seemed unclean. It seemed like there should be a way to there should be a way to have the thing actually figure out how much capacity it needed rather than this sort of like Alchemy in guessing.

*01:25*
Whereas in fact it appears that the way we choose this is stochastic graduate student descent, where you take a large enough population of graduate students and then eventually they throw enough things at the wall. Some of it's sticks and then we repeat and given a sufficiently large supply of graduate students this does like converge eventually. So yeah, so the general rules of thumb are like lots of lots of trial and error.

*01:51*
But it seems like there should be a way to do the opposite version Where you start with something simple and then like why why can't you just have a tiny model? Because it can't express the function you want. So it seems like there should be a way to start with something which is very simple and then like realize during training That the thing you have is too simple, and then add stuff to make it complicated enough, but not excessively complicated.

*02:11*
And so this is a diagram from 2016 of like we have a fifth-order polynomial Like with plus noise, and then there's like an optimal if you consider like the amount of data you have, the complexity of model you want to be using to make the best use of this data, like changes depending on how much data you have So this is like a logarithmic axis to the bottom. And then how much capacity capacity do we want on the left? So this is like a case where the optimal model size is varying.

*02:39*
And it seems like there should be some way to like change this as you go. So first self-expanding neural networks. So here I'm my my supervisor, my formal supervisor, Kristian Kersting, my de facto supervisor, his postdoc Martin Mundt, and my master's student, Robin Menzenbach, who published with this.

*03:00*
So first I'm going to begin with an old example from 1989 when someone was doing considering backpropagation networks and they wanted to start with like one node and then add more nodes. And what they did was realize, well, okay, let's just assume it decays exponentially. Let's assume the arrow is going to decay exponentially towards some fixed thing.

*03:20*
Then what we could do is we could just wait to see when we think it's converging, and then add stuff when it's converging if we think it's converging too early, or stop once we think it's converging to something which we find itself This has the cost that you're now optimizing the thing to convergence before you add more capacity. But this also, and you can see there are other issues like Who said the thing had to go down monotonically or nice and exponentially as you can see as a trajectory of it messing up in the middle? And so yeah, what do we Like this is we're adding a single node at a time.

*03:53*
What do we do if the optimizer is we have some stochastic optimizer if we're adding quite a lot of like quite a lot of capacity, like we have to decide how much capacity we're not just gonna add one node and converge? Like if you imagine you've got a like hundreds of millions parameters network, you're certainly not going to be adding nodes one at a time and converging every time. This is terrible in terms of time.

*04:12*
And then also if you're going to add capacity new parameters, like you need to figure out how you're going to initialize your parameters And then also we've just talked we're just talking about adding nodes, like you might want to add whole layers. Maybe you'd also want to not initially choose the depth of your network. So this seems like a like a problem you also would like to like to be able to solve.

*04:32*
So when we started when we work started working on self-expanding neural networks, we had we looked at the like GradMax was pretty was very recent from Google. But we looked at the arrangement of the methods we had available and there's these sort of three sort of three key questions of like when should you add stuff where do you want to add stuff in your network and like what are you going to add right and so anything which does like I was very wary of anything which required the loss to converge or which look directly at the error because if so if you look at the error you need like the error only follows only tracks if the loss is converged and if you need to keep repeatedly converging your loss before you add things you're going to take much longer to train a new IDD one. It seems like you should be able to see the point at which you should be able to see that you don't you are not going to be capture able to capture everything you want to capture before you have in fact optimized all your current grammar And so that was the in terms of the existing stuff on when.

*05:29*
And then on what there was not so much. GradMax had answered the what question with they're trying to argmax the vanilla gradient. Which I was and then but I was slightly worried about this let me see and so they were using argmax on the other gradients.

*05:49*
And the case of the paper is let's take the GradMax idea of argmaxing gradients, but like if we use the natural gradient and second order methods, we get much nicer properties. And then we can also back out this answer to what to get like when and where to what. So first just like are we gonna When I'm going to talk about these second order methods, the idea is you're going to you'd have an existing network, as we can see.

*06:17*
Yeah, suppose we have some product We want to add capacity to it. The first key thing is we want to add we want to have some way where we're going to add new parameters, and this is not initially not going to change the function This means I can then take some like second order expansion around my current network and ask like how much better would the optimum be with new parameters or things like this. But like you want it to be differentiable, you want it to be differentiable to add in add a new parameter.

*06:41*
You don't want to have like a sudden spike in the loss when you add. any parameters necessarily. And so in this case, this is if you want to add a single neuron, there's a trick which works, which is to just zero the output points.

*06:52*
So you can have whatever input weight you like and whatever activation you like. As long as your output weights are zero, it's not going to change the network. The first common question you get then get is, ah, but now the gradient's broken.

*07:03*
And the answer is like not completely. Like the, so the it's true the gradients don't pass through to these weights, but the weights that you have in fact zeroed do get gradients. And so the trick with these sort of things is to arrange things so that you zero some weights.

*07:17*
It does not change the function, but the weights which you have zeroed are picking up gradients, which means they can then get moved away from zero and then everything starts working as normal And then there's also the question of how do you add depth. And so initially in SENN we were constrained to perceptrons, and we have one answer to this. Like in general, you want to look for a way in which you can add parameters without changing the function It's more complicated for depth.

*07:39*
What we settled on here was find some way to make make it possible set the linearity to be set the non-linearity to be linear at the initialization point, which is like some like metaphorically into setting the setting the weight to zero and then you can do you can compose a weight matrix with its inverse and if this thing is linear in the middle then this is the identity at the initial parameter There are other ways you could do this, especially if you've got like nowadays with you've got like a big residual connection all the way down the network. This is easier, but if you've got a full neural network, you haven't got the luxury And so yes, we needed an activation function which we could set to be the identity, and we'd be doing work on rational activation functions. And so a rational function does indeed contain the identity of this way.

*08:26*
So we chose a low order rational function. And there is a setting. So you can see we had like alpha x plus beta plus gamma x over one plus x squared.

*08:36*
it and you can show that like if you have enough of these neurons you can approach you can now do start doing that they have other nice properties like you can take a rational approximation to a function this way as well But the key point for SENN is that there is a setting of these parameters in this activation function which makes it linear, which means this trick where we have like a note where we take weights and then they're inverse. works and then inserting a layer is like initially does nothing. Okay, so first like what are we gonna do?

*09:04*
We're gonna introduce something called the natural expansion score, which is given by the gradients. Like it's the it's the squared size of the gradients using the inverse of the Fisher information matrix, which is like it's you can think of it as the second derivative, a second derivative of the matrix some approximation of the second rows of the matrix. Or you can think of it as we're looking, we're taking the size of the gradient in a function space, like in the output space of the network.

*09:28*
And the idea of the so first I'm gonna say like how this actually answers our questions and then I'm gonna go into more detail on like how we get the natural expansion score. The first thing is that If the the idea is that if like so we when do we want to add more capacity? The idea of the score is that if this if adding more capacity would increase the score, then this more capacity will be used.

*09:51*
And so what we're going to do is we're going to look for like, will there be an increase in this, like, in this in the score when we add so that this the score is like cannot go down when you add more capacity. But when we add more capacity, is this going to increase the score in a server? how much and if it increases it enough then we're going to have more capacity.

*10:09*
You note I said earlier this is like the squared norm of the gradients in the Fisher like in the inverse Fisher metric. The reason for this is if you take the vanilla gradients, if I add many copies of like suppose I have a neuron which is helpful. Like I'm currently reducing the loss by optimizing this neuron.

*10:26*
If I add 10 copies of that neuron, they all get the same gradient, right? And so now I can like unboundedly increase the total like norm of my gradient by just adding very many copies to this neuron. This is bad.

*10:35*
And so I was sitting in the bath thinking How do I avoid this problem? And I thought, and I realized, ah yes, if I do if I do second order methods instead, this inverse will actually capture this and mean that adding exact copies of things you already have doesn't like doesn't Because the inverse will actually just normalize this away. It'll realize we'll have 10 copies of the same the same neuron and downweight them by a factor of 10 and everything will perfectly balance.

*10:59*
And so yes. And this is equivalent. So like so there's two ways of thinking about this.

*11:02*
One of this is this is a second order expansion of a loss and ask where the minimum will be. And it makes sense that having 10 copies of the same neuron doesn't change where your minimum is. And the other ways to think about this we're asking this in function space.

*11:11*
And what it means to have 10 neurons which are the same is that they express the same direction in function space And you do not change your expressivity if you add 10 copies of the same direction of artists. And then the question is also the what question, what initialization to use. And the answer is again, we're gonna have we're gonna take this natural expansion score and we're gonna ask what initializations would result in a larger natural expansion score.

*11:38*
expansion score. And like this now becomes a slightly more complicated complicated question. Like in principle, what you could do is you could optimize over the ways of initializing things and try to maximize the increase.

*11:49*
But certainly this gives you a selection criterion between If you have specific ideas for the ways in which you can initialize your capacity, you can ask how big would the increase in the score be? And then like argmax. Okay, and so the right idea of what we're doing here is so suppose we have this curved surface is the manifold of networks functions expressed by our parameters.

*12:15*
And then like locally for a small change in the parameters, there is a small change in the output of the function. And we're going to lineari linearize this. And so we have this tangent space.

*12:23*
here. And what it means for us to not have enough expressivity is that we cannot ex there is a direction in function space. That is to say if the so if the loss is not currently zero, there is a way the outputs of the network in terms of it as a function could change, which would reduce the loss.

*12:39*
And what it means to say we don't have enough expressivity is that we cannot move in this direction in function space that we want to move in, because it cannot be expressed by our current parameters. So suppose in this tangent space we could currently move in this direction but we actually want like our loss telling us we want to come over here and so the question the thing which is which we're trying to answer here is If I add more parameters to my network, which directions open up in tangent space? And how much of the direction I would ideally move in, infinite expressivity do I recover this?

*13:07*
way. And so you can also look over here and suppose suppose A1, like so A here is the direction we would like to move in. Like the loss is telling us go in this direction.

*13:17*
And A1 is the direction we can currently move in with our current parameter. So you can see we can still reduce it. Like I've not converged things, but I can see I can still reduce the loss by going in the direction a1.

*13:27*
But were I to introduce something which also expresses direction a2, I could go in this better direction. And I can ask how much better is this better direction? Okay So and so look I'm gonna give one intuitive picture of the derivation with the natural expansion score.

*13:44*
So we have this gradient we have this direction we would like to move in in function space Like like we have our black box function, and like if we were if it could just express arbitrary things, this is the direction we would like to move in. And so take the direction you would like, like the gradient in function space and split it into the part which is in the tangent space, so like in the directions expressed with our current parameters and the part which is orthogonal to that. And we care about the size of this the directional, like the express is expressible expressible direction.

*14:14*
So obviously this is bounded by the actual gradient function space. You can't project the function direction in function space and get a larger form. But what we're gonna do is we're gonna try and I'm gonna show that like the natural expansion score corresponds to taking this like the express like the size of the expressible the projection of the gradient function space onto the expressible directions.

*14:39*
And so the first thing is that what it means for the gradient to be expressible here is that there exists some vector in the in like there's some exists some small change of parameters t such that the Jacobian which maps the changes in parameters to changes in functions captures this movement. There might be multiple such t but there is going to be some unique smallest in the norm in parameter space. T star, and so this exists and it is unique.

*15:09*
And so this unique solution is given by the Moore–Penrose pseudo-inverse. So this direction for a current parameterization of a network, this direction which expresses like maximally captures the gradient in function space and is minimal in terms of a change in parameters is given by passing the gradient through the Moore–Penrose pseudo-inverse of the Jacobian And so what we're looking for, so we know that this thing, T star plus of the Jacobian, moves optimally as optimally in the direction of the loss in function space And so therefore it captures this two norm of the expressible directions in function space. And so we want this quantity, which is the two norm of this.

*15:52*
And now we're going to do a bunch of expansions in the algebra. So first we're going to expand our earlier definition here. So the Moore–Penrose pseudo-inverse can be written this way, provided this inverse exists.

*16:04*
And so we can write down is JT star. And here you see we're using Moore–Penrose pseudo-inverse. And we get this expression.

*16:15*
And then we're now we're gonna need like some expressions for this product of these Jacobians. So this we're gonna put this as the Fisher. So this is this is behaving like our second derivative here.

*16:26*
And if you expand this out, you will find the The quantity you get out of the very end is this GF inverse g. And there's different ways of thinking about this. So as I said, like we can see this is equivalent to like the norm of the expressible direction Alternatively, this is the norm, this is the inner product between the natural gradients and the gradient. So Lots of ways to think about this.

*16:51*
One way to think about this, the natural gradient tells you if the loss was quadratic, how would you jump directly to the optimum? And then the you can see if you take this movement, you would take Like the step you would take ideally to get to the optimum is the current gradient. You're going to get like a change in loss up to a factor of a half.

*17:14*
Yes. You'll note also we have this F inverse in here, which is the second derivative of the network. And there's no particular reason to believe this is actually inverseable.

*17:23*
Fortunately, add a small epsilon, invert it. You can the limit when you send this epsilon to zero exists and gives the pseudo-inverse we were talking about earlier. In practice, you don't send it to send it to zero, but like This is the right motivation.

*17:38*
And then the other thing is so far I've been assuming we have I've been waving my hands about the metric and the outputs, but I've been speaking as if we were using the Euclidean metric. So if we had like squared error on our output space. For a general thing like some categor categor some categorical loss, we'd have a slightly different metric, but we can change bases and the thing will still work.

*18:00*
So in summary, the idea is we have this score, et it, which captures how good our current parameterization is at moving in the direction we would like to move. We add new capacity when this would introduce this produce a significant relative increase in this score. We add it where in the network, it would most increase the score.

*18:18*
So if you've got multiple places you could add it, you can ask how much will they increase the score and use argmax and if you're comparing different initializations again you can argmax and then if you're asking like if you are about asking like how much to add, you can add you can consider adding some, and then you can ask if I were to add even more, how much more with a score increase, this kind of thing. And then you can assure it, you can ensure it like it terminates. So you can ask for a relative improvement and you can also ask for like an absolute improvement.

*18:45*
improvements. So if you like you can imagine that if your loss is currently 10 to the minus like big number, strictly speaking you can get a relative improvement in loss. But if you add some like absolute threshold then people avoid like adding info capacity to keep getting like tiny extra epsilons in loss.

*19:03*
Oh yeah and then the other note is I had F inverse where F is the second derivative of the network. The second derivative of your network for a large network is not going to fit in memory and you're certainly not going to be able to invert it. So you need tricks.

*19:17*
I'm going to lean heavily on the Kronecker factorization, like approximating the second derivative is the second derivative. of it as like being Kronecker-factored between so this means like there's a you could imagine the second derivative as like a covariance it's it behaves it it behaves like a it looks like a covariance between gradient vectors Right. And roughly speaking what this Kronecker-factored thing is doing, if you've not seen it before, is it's factoring this sort of gradient for a linear weights matrix.

*19:43*
A linear weights matrix goes from input to output space And you can fact like you're going to factor this into a covariance on the input space and a covariance on the output space. And this is going to end, like you can show that this is a pretty good approximate this is a pretty good approximation and for the total covariance. And it's instead of so if you had like say your input space was D and your output space was D Then your gradient vector is size d squared and your covariance matrix or second row set is size d to the four, which is bad.

*20:12*
If you instead do this and you have a covariance of size input plane input and output by output it drops back to d squared and now your second derivative is the same size as your actual parameter matrices and things become much more manageable Okay, so show some things in action. So this is in the case of this is a like a nice small motivating example. If we look at We're trying to predict some function.

*20:34*
You can see we've got the red points and blue points and watch how obvious this is. First introduce a single layer. find a classification boundary and then what what I'm asking here is my proposal is I add a new layer after the current one.

*20:49*
And The score initially is going to say no point adding a layer. I'm currently making lots of progress with my current layer. You're not going to get a large relative improvement, so don't worry about it.

*20:57*
And then we're going to optimize this. And you can see down to here, like our initial layer has found something approximate the classification boundary but not perfectly and then once we've squeezed a lot of juice out of our current layer the score is now going to say ah yes if I had an extra layer I could make a lot more progress and then so then we say Okay, fine. Let's add a new layer.

*21:13*
And now the score goes back down. The score is saying, oh yes, I've got loads of things to do with my current parameters. Everything's fine.

*21:18*
Continue optimizing. And then again, we're going to add another layer. And you see the process repeat And then at the end we have a much better approximation than we did initially.

*21:27*
And we didn't have to specify how many layers we wanted. This is again like another nice small example In this case, I can actually plot the space of neurons we can add. This is a very simple one.

*21:38*
This is a single-layer perceptron approximating some function. So the red dashed line is the function we want to approximate. And I've got a bunch of samples as blue crosses.

*21:48*
And what's happening here, you can see these black dashed lines specify like the location in the input space which the current neurons are sensitive to. So you can see we have three neurons right now They're kind of located here. And I was using these rational activation functions.

*22:01*
So a neuron is specified, is fully specified by the location and input space it's it's sensitive to, which is a the x-axis here and like the length scale of the nonlinearity, like the scale of the weights relative to the nonlinearity in the function. And what you can see here, and then some like this color is going to be the natural expansion score on the full space of possible neurons we can add. Again, this is quite a small example, which is why we can plot the full space of neurons.

*22:27*
And so You can see here that blue, there are quite a lot of regions of a high natural expansion score. And so we can take one of these and say, ah yes, this is a high expansion score in this area. I'm gonna add a neuron at the location spec here So you can see we picked up a new neuron down here.

*22:44*
What it's done is it's looked at this function and said, oh look, we've got a big error in approximating the function here. If we added a neuron which was sensitive to this region, we could optimize it and then reduce this error And so it's gonna we add a new neuron and the neuron number has not yet been optimized, the neuron has done nothing to the function so far, but immediately the natural expansion score drops because it knows, oh, I'm gonna be able to optimize this region No longer need this. And also I have a lot of progress to make with my current parameters.

*23:07*
So the natural expansion score is going to drop in the whole region. Now we optimize this. And you see indeed it has massively reduced the error here.

*23:16*
And now natural expansion. score has gone back up again because we've exhausted quite a lot in what our parameters are, but you can see that now the new darkest region is going to be somewhere over the new bluest region is going to be somewhere over here because this is where the remaining remaining gains are. And then you can run this a whole bunch of times and you'll add a bunch of neurons and you'll see you'll get a very close approximation to your current function.

*23:39*
And then yes, you can run this on something like on MNIST, and you will find that you get relatively consistent sizes and relatively consistent accuracy And that you can also do things like you can ask for the you can choose how much of the of the data set you give and exhausting like fitting the data set of different sizes require a different number of neurons and you can speed up like the actual required number of the number of neurons this thing chooses is going to increase roughly logarithmically in the amount of data you have. And then this example is a dense net a dense net on CIFAR And what I did here was I use I did both the layer expansion and the width expansion. And so early on in this crazy region, it's adding layers, which is sort of like the which which line is which index gets a bit messy here, but then one Once you're about here, it has added a bunch of layers.

*24:27*
And initially it adds quite a lot of capacity. And then this one can also go like and then is going to start like reducing the capacity. Like in this version here, I also included, I did mention this earlier because this makes me more complicated but you can run thing this is equivalent to a pruning score so you can also run the thing backwards and then you can see that we exp we expand capacity so then it drops off And this is also the other experiment I did here was to cycle the learning rate in a loop and check that it was stable.

*24:56*
And indeed you see if you cycle the learning rate in a loop. Arching with high accuracy and then dropping back. The reason this happens is that if you have a if you have a high learning rate to effectively turn you turn up the temperature, the neural network gets more messy.

*25:09*
And so the number of It's effective you approximating things that are lower fidelity. And the number of neurons you need to approximate a lower fidelity is lower. So you see the thing of neurons.

*25:22*
Cool. So SENN is a method for complex quick like building things from the bottom up. This also is like hopefully gonna this the idea here is to make these more efficient as well well so that the networks are smaller.

*25:35*
And the idea is that this was a this is a nice mathematically this is a nice way to answer like when, where, and how to add parameters Like the fact that I had a big G F inverse G, like making this the engineering and like the complexity can be annoying, but like certainly like the maths itself is and is make these quite nice. So the next thing I wanted to show was how does this work for continual learning? So this is joint work with my colleague Roshni, me, and then Martin and Kristian

*26:08*
Kersting again. And so who knows continual learning? I don't know how much continual learning we have in the room.

*26:15*
I'm guessing we have Some continual learning? Yeah. Cool.

*26:20*
So the idea here is we have a sequence of tasks and we start on We start we trade on some initial task and then we're going to then we want to then we've got some new tasks coming along and we want to be able to trade on this new task and gain performance on this new task without ruining our performance on the old task. And one of the classic ways to do this, EWC style, is to take a quadratic regularizer, which is to say that you you consider the point, you know what parameters you have that work well in your old task and you want to like not move too far from those. But like maybe some parameters are more important than other parameters for your old task.

*26:52*
And the most important parameters for your old task you really don't want to move. But maybe some of the parameters were completely superfluous in the old task. Those ones you can move as much as you like.

*26:58*
And one way to express this is by having a quadratic regularizer which says which directions in parameter space are constrained by the old task in which are not. And so the way what this looks is you have like a quadratic loss. It looks like kind of like a weight decay loss, but it's like shaped by which things are most important.

*27:14*
So S here is a matrix is that is the regularizer telling you which directions were most important for your old task. And then L sub so you can see it's s sub t minus 1 for task t minus 1 And L sub T is the loss on our current task. And what we want to do is to get good performance on our current task without losing performance on our old task.

*27:33*
And what we've done is we've approximated locally the loss of the old task quadratically So what we're gonna do is we're gonna like augment in the loss on the current task and this quadratic approximation of the old task. And hopefully find something which satisfies both however there's a trade-off here you can see there's a lambda here because people have to sweep this parameter suppose lambda was like infinity Your parameters are not going to move. They're going to stay exactly where they were on the old task.

*28:01*
Great. You don't lose anything on the old task. Terrible.

*28:04*
You make no progress on the new task. Suppose lambda was zero. You just fine-tune on the new task.

*28:09*
Probably you don't completely set fire to everything on the old task, but it's not going to be pretty. And then there's this trade-off where you move lambda around And if you set Lambda high, then you preserve the old task well, but your performance on your new task is going to be sketchy. And if you set lambda low, you're going to rapidly adapt and you're going to pick up new tasks quite quickly, but you're going to forget what you're doing.

*28:31*
And the idea here is let's take sen. So you remember sen had this F inverse, had this F which is the approximation of the second derivative. So it's going to gel nicely with our quadratic regularizer, which was expressing what we can't move.

*28:43*
the new tasks. And what is the sense in which we might want to expand our neural network and continual learning? Well, why is it I don't want to move my parameters?

*28:51*
They're going to mess up my old task. Suppose there are parameters that I would like to move for my new task, but I can't because my old task needs them. This is a the obvious case where I want to this is the case where I want new capacity for my new task.

*29:04*
My old task needs these parameters, my new task also wants these parameters. Let's just Like this is like if you just copy those parameters and say, hey, new task, here are these parameters, like that you can play with them without messing up the old task. The idea here is gonna be so task zero, we train on some network.

*29:23*
zero and then we're gonna go to T1 and then we're gonna find ah yes we would love to move some of these parameters but we can't because the old task needs them. Some of these maybe we want to move but the old task didn't need them so that's fine But some of these we're going to want to move and the old task did need them. And so what we're going to do is we're going to find which ones those are using the natural expansion score.

*29:41*
The natural expansion score tells you which things you want right now The quadratic penalty tells you which things the old task needs. And then you're going to add things which you both want and which the old task needs. You're going to add a new copy of them to use for the new task.

*29:52*
And then you're going to train on the new task. And then when you want to go to some third task, you repeat the procedure. You now have a quadratic penalty capturing what you needed for task one and task zero.

*30:02*
And what you're gonna do is you're now gonna ask, what do I need for task three? What does the natural expansion score say I say about which parameters I want to move for task three that I can't currently move because it's pinned by my old tasks and then duplicate those And so what we've done here is we've sidestepped this initialization question because so we're assuming that like we're in an app, we're in a continual learning setting where if I were to just fine-tune on the new task, I would get good performance. Often it is true that if you just fine-tune on the new task, you would get good performance.

*30:32*
The reason you're not doing this is because you would forget old things. What this tells us is that our current neurons would be sufficient were they free to be moved. And so we have this like this is a nice this like is now a very nice question to ask with a natural expansion score because you know which initializations would be good.

*30:49*
You just have to figure out which of them, which of them are both useful and unrestricted. And so you know that if you duplicate enough of these parameters, you'll be able to get the same performance as if you just fine-tuned on a new table task. And you also and so yeah, let's see if we can get to.

*31:07*
And so yes, here we're gonna have Previously in the natural expansion score we had F. Here we have like F bar, which is so F is the current is the is the curvature of the current task and we're adding lambda times this quadratic rate regularizer. And so eta-reg is this familiar GF inverse g, but with this lambda times this quadratic regularizer in it. And note that this is inside at inverse, so if the regularizer is large, this reduces the value of eta-reg.

*31:34*
So eta-reg is like how well you expect to do on the last on the current task, provided you obey the regularizer and don't mess up the old task too But then suppose we were to duplicate some current parameters. So we've got like the old parameters and the new parameters. The old parameters have the regularizer The new parameters do not.

*31:53*
And so you can then like have this block matrix and you can ask, okay, if I fully duplicated all the parameters, what would happen if I now compute if I compute my natural expansion score and you'll get that the answer is it's as if this regularizer doesn't exist because it can just it has a full copy of all the current parameters it can just use these ones and then this now lets you allows you to ask questions about okay I'm gonna Duplicate some subset of the parameters and which subset of the parameters should I duplicate in order to get a good improvement in the natural expansion score? And what you can show is the improvement in the natural expansion score from duplicating things is like It's not going to so the your initial performance if you don't duplicate anything that's eta-reg. This is if you optimize your current task without messing up your old task according to the quadratic regularizer The best you can get is like not having any regularizer, just fine-tuning.

*32:42*
Like, and we're supposing this is good enough. And so you know that the increase you'll get the network expansion supposed to give you is like it's like if the at most is the difference between having like having no regularizer and having a regular Regularizer. And then you're gonna like add, you're gonna duplicate parameters until you recover like most of this, most of the difference.

*33:04*
And then you can see so lambda is controlling the strength of the regularizer, and this is an example where we're And the idea here is you can see that for large lambda values, so this is parameters added during a task. When I say lambda is large, I mean that I want to really not mess with my old task. I'm being much more strict about not changing my old parameters.

*33:29*
And what this means is that this method will now add more parameters because it has to, because it is more constrained, that means it needs to add more new capacity in order to have the same performance in the new task versus when lambda is smaller it doesn't need to add as much and then you can see that like for the very large lambda we get worse performance and then as we reduce lambda we get better performance And if we reduce it too far, we get worse performance again. This could be some transfer thing. It could be only so if you make these things small enough, then like the linear algebra starts misbehaving.

*33:58*
But certainly we see we get this performance like screw relationship we expect. And then I'm realize I'm gonna give it short on time, so I'm gonna skip through some tables. Roughly speaking, accuracy pink is if you do this thing and you see that like we're getting pretty strong performance.

*34:13*
Size of the dot is the size of the final. network and we're getting relatively small networks. And then here is a final note I mentioned we have this inverse to deal with.

*34:22*
And you have to be slightly careful with how you deal with the linear algebra of the inverses here. You can see like you actually will get different performance. You have to you're gonna have to make approximations because doing it exactly is too expensive.

*34:35*
This is a case where we took like like a very small network, but we could do it exactly. And then depending on which method you use for doing the inverses, you'll get better or less behavior. So if you're too approximate But this is what lambda should do.

*34:49*
High lambda should mean that you add lots. Low lambda should mean you have add basically nothing. And if you're too approximate to make too many, too many approximations, like it's not going to be very responsible.

*34:59*
But if you do everything exactly, it will be very corresponding to lambda. And then you can choose better approximations. So this is this is exact and slow, this is fast and complicated, this is fast and simple.

*35:09*
Fast and complicated, sometimes the right answer. And this network started at some point research. So you see that in the for a tiny lambda setting where it can just reuse the it can just use the current parameters, it doesn't add enough.

*35:24*
So in summary, I introduced the natural expansion score to answer these questions, when, where, and what to add using this like unified second order methods perspective. projection perspective which I mentioned earlier on the slides. And then in the second half I talked about how you can use this in continual learning to answer this question of if you want to preserve performance on your old task and also have adaptive adaptivity for your new task How can we break this trade-off?

*35:49*
So like we have this trade-off with lambda. How can we break this trade-off by just adding more capacity? And it turns out that quadratic regularizers and the second order methods used in SEN gel together very nicely.

*36:00*
So you can also

**Sylvain Chevallier**
*36:10*
So we have some time for questions because before moving to to the next to the next talk. So who has any question here?

**Rupert Mitchell**
*36:23*
Yeah

**Sylvain Chevallier**
*36:23*
Oh

**Participant**
*36:25*
Thank you for the presentation. Could you give an example of regulation matrix S T minus one?

**Rupert Mitchell**
*36:34*
What what what sort of matrix do I need?

**Participant**
*36:37*
Yeah. How do you choose the

**Rupert Mitchell**
*36:41*
what you so what what you want us to do, right? Let's go back to Let's go see the equation. So the job S has to do is to appro like it's going to approximate the loss you would get on the old task So what we're trying to avoid is losing performance on the old task.

*37:04*
Suppose the old task has been optimized to like a local optimum and is like the loss is locally convex here. We're going to take, so what we want SG to behave like is a second order approximation of the loss around this local minimum Right. And so for a small change in the parameters it's going to capture how the loss how the loss on the old task would change.

*37:19*
And so what it is is a quadratic approximation of the loss on the old task if you do that in a fully dense like covariance matrix, it's gonna be disgusting. So what we do is take now it's died. Here's an example of something Kronecker-factored.

*37:39*
So like the Kronecker factorization is where you have instead of having one consider a particular particular linear weights layer, instead of having a massive covariance matrix of like dimension in in times out by in times out You're gonna take, you're gonna factorize it as in times in times out times out. This is one example of such an approximation. There are many ways of making this more accurate if you want to add more complexity or more cost but like this is the I think this is this is like significantly better than diagonal and still the same size as the weight matrices themselves and pretty manageable.

**Participant**
*38:09*
Okay That

**Rupert Mitchell**
*38:10*
answer the questions? Yeah.

**Participant**
*38:12*
So in your regularized metric like eta-reg, you have your your Ft is like the second order approximation for the current task yes plus lambda times the second order approximation of the previous task

**Rupert Mitchell**
*38:34*
yes

**Participant**
*38:35*
And do you only focus on T minus one or should you have like

**Rupert Mitchell**
*38:40*
You could telescope

**Participant**
*38:41*
it. Okay.

**Rupert Mitchell**
*38:41*
Like the so ideally what you do is so suppose we didn't care about cost And we just had like a full covariance matrix, you just add them, right? Like EWC elastic weight consolidation, there's like ways of doing this. Sometimes the thing which should be correct mathematically not the best thing but like what you're gonna do is you're gonna take some what you're gonna do some version of adding them. The only wrinkle here is that Kronecker-factored is very nice apart from the fact that Unfortunately, the sum of two Kronecker-factored matrices is not a Kronecker-factored matrix. And so you have to like so there's like you also have to like do some approximation in your telescope.

**Participant**
*39:17*
Okay Thank you.

**Sylvain Chevallier**
*39:21*
Yeah, maybe I missed something, but in the beginning you showed that to add a new layer we have to use non-linear activation function.

**Rupert Mitchell**
*39:29*
Yeah, so like this was in the case of a feed forward net in the case of a feed forward network, like a multilayer perceptron.

**Sylvain Chevallier**
*39:37*
Yeah, so

**Rupert Mitchell**
*39:37*
one way so you want to introduce a new layer without changing the function, right? Yeah. Should I repeat or do you want to ask a specific question?

**Sylvain Chevallier**
*39:45*
I just wanted to know if maybe I missed something in the last part of the presentation, but is there a way to add something that is non-linear as a layer?

**Rupert Mitchell**
*39:53*
Is there a way to add the nonlinearities here as a layer?

**Sylvain Chevallier**
*39:57*
Yeah. I mean

**Rupert Mitchell**
*39:58*
so like a normal layer is just so is to add a layer we want to introduce like we need to insert a linear layer and some non-linearities. like this residual connection that's passing all the way up the network. One way to do this is to have a parameterized non-linearity where the parameters can be set to make it linear.

**Sylvain Chevallier**
*40:18*
Okay.

**Rupert Mitchell**
*40:19*
And now you can arrange this to an But so the idea here is that for sigma is the I've chosen sigma p to be like a family of non l of nonlinearities, which have linear as a special case

**Sylvain Chevallier**
*40:30*
Okay.

**Rupert Mitchell**
*40:30*
And then I set it to be the linear special case. And then I arrange these whites. So they're like I have some weights here and then I undo these here.

**Sylvain Chevallier**
*40:39*
You have some examples of non-linear function that you use?

**Rupert Mitchell**
*40:42*
Yes, rational activation function. So this is the one I chose here. I just needed some I need all you need here is like some parameterizable nonlinearity which contains linear as a special case In this case, this is a like a three degree of freedom.

*40:53*
I mean it's like up to scale, it's two degree of freedom rational approximation, where it's like linear. combined with like x over one plus x squared and one over one plus x squared. And then you have to take some you take some linear combination of one over one plus x squared, x over one plus x squared squared and x. This happens to be the activation function we had lying around in the group which was parameterized and people were enthusiastic about.

*41:15*
Like this has lots of other nice properties, but like the property we care about for this purpose is that it has a special case of linear function Yeah, so this is the one I used for the initial step fronts. With new architectures where you have this residual connection, you can instead do tricks where you just like you use the residual connection to make sure that the function remains unchanged and you just like initialize such that you don't mess with it. Okay.

**Sylvain Chevallier**
*41:37*
Thank you very much.

*41:39*
Thank you so much.

*41:40*
I think we have time for one more question.

**Rupert Mitchell**
*41:42*
There are many. Yeah, yeah.

**Sylvain Chevallier**
*41:47*
A question about the inversion of the Fisher Information Matrix.

**Rupert Mitchell**
*41:51*
Yes.

**Sylvain Chevallier**
*41:53*
So you assume that it's second order approximation of the loss surface is correct so is it correct and the second one

*42:10*
is related to this one

*42:11*
do you really need

*42:12*
the entire

*42:13*
Fisher

*42:13*
information matrix

**Rupert Mitchell**
*42:15*
So the that's this is this this is two So the first question is like, is it correct? Do you mean that like does there exist a correct local second second order approximation, or do you mean that is my approximation exactly the same as the exact version that approximates?

*42:28*
I mean that
*42:31*
At the

*42:31*
usually at the end of training the loss surface is flat in many directions.

**Rupert Mitchell**
*42:36*
Yes.

*42:38*
But we know that if we make two

*42:39*
large moves

*42:40*
in this

*42:40*
direction.

*42:41*
So

**Rupert Mitchell**
*42:41*
in fact the loss surface is not actually quadratic. So the like yes like this is like this is not going to perfectly predict the loss improvement for no because it's like the like the final loss improvement like it the key thing it is doing here is giving a sense of like like a relative sense to scale of how useful directions are and especially saying whether they're redundant or not Like if there are if there are if there are things which do the same thing, they're gonna be the same in the true loss surface, and they're gonna be the same in the quadratic approximation And then like for like obvious things like like like like brute force or like how large is the gradient, it's also going to be roughly correct. But like yes, if you move sufficiently large, then okay comes apart. And there's also other questions about like how well are you doing relative to the true second order approximation, the smaller second order approximation you have, and so on. But like yeah. Maybe we could take we could squeeze another question or

**Guillaume Charpiat**
*43:32*
yeah please give it a question. So I have a pro question to this one. Yeah so the fact that you take so the the natural gradient So did you hint about the hint about the scale of the move, the amplitude of the neurons you have to add but it's just saying it's right. So the question is when you add neurons, does it create instabilities in the training or not? Because you mentioned at some point

**Rupert Mitchell**
*43:58*
Yeah, oh so that that was so that was the case where I intentionally messed with the learning rate. I was trying to show that the thing is in fact remarkably stable. I'm ramping the learning rate up and down, right?

*44:06*
And I'm like throwing it out of its optimum and like trying to see that it doesn't like do anything completely insane. Like, does it add instabilities? If you add so if you have too much capacity at once, like you can st like your approximations can start breaking down.

*44:20*
So the training itself, I never had problems. with this. Well I mean like okay like once it's tuned but like the if you have a stack of approximations where you're trying to figure out what the second derivative is and what the gradient is, and then you suddenly have a bug which throws in loads of capacity.

*44:34*
You can have very easily have a feedback where like you where like your like your approximations break meaning you add lots of capacity which makes the approximations worse which means you have more like this, this can be a bit delicate. But like if you're doing things correctly, like there's no reason this should happen. Like in terms of like with that if everything done ideally, it's just that like you like obviously in practice things can go wrong from an engineering.

*44:54*
Did that answer the question?

**Guillaume Charpiat**
*44:55*
Okay, well we have we top one.

**Rupert Mitchell**
*44:58*
We top one. Okay, so let's thank the speaker again. This is the hand

