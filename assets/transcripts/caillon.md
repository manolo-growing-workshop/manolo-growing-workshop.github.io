**Sylvain Chevallier**
*00:00*
For the final talk of this afternoon before the panel, we have the pleasure to welcome Paul Caillon. So we will be hearing you now for forty forty five minutes.

**Paul Caillon**
*00:17*
So thank you to the organizers first of all to for having kept the the event because the location had to change. So yeah I will be presenting a work that started in twenty nineteen when I was in PhD thesis with Christophe Cerisara at Nancy and that received this year best paper award at ECML so it's It's not that I'm an advocate an advocate for slow science, but sometimes getting rejected like a couple of times makes your makes your paper better. And so I guess you've all been hearing about why we do actually growing neural networks but i i will still explain why we why we started doing that so the idea is to start small and add new capacity as you as you learn and let your capacity evolve basically during training and so you reach both your full capacity and your full performance by the end of training.

*01:38*
And ideally if you consider your neural network as a direct acyclic graph you could forget everything about layers and things like that. Unfortunately that does not work well with the efficient implementation so we we are still going to talk about layers sadly and so it all started with being able to learn in streams meaning that so instead of having standard fixed data set you could learn from like evolving data from let's say micro-blogging platforms because at that time twitter had an open access to their to a part of their data at least And so if you if you manage to find a way to know when you need new parameters, you can expand the your network and so this this was like let's let's not say the start but this was a big work in 2018 that's aimed at diamant dynamically expand your neural network There is also a biological motivation of which I am no specialist but I've learned and I've read some things on it is that basically in your brain how the way it works it's It's not only the synaptic connection that get get that gets updated, but sometimes some of them gets erased and some of them get created. So you the way your brain work is has some structural plasticity even though we don't exactly know how it works.

*03:37*
There is a biological motivation behind that and so some works some like seminal works on your on this on on these growing networks had also the idea of finding the let's say optimal architecture for a given task And so that was the whole thing about neural architecture search, but so you can Optimize over a set of given architecture and find the best validation loss around across all this set of given architecture so you can so in the paper DARTS they did some continuous relaxation so they could basically compute gradient over the over the the architecture choices they had but it was neither well the relaxation was an approximation and you are always restricted by the set of possible transformation that you allow yourself because either you allow your model to go anywhere and then your optimization data set over architectures is too wide. Or you have to fix yourself and then you might not find the the option. more architecture but neural architecture search was is also an application domain for growing neural networks and so for these ideas some work that was proposed and so I'm talking about like nearly prehistoric science because it it's like in the 2020s. But some so some works that that was proposed that were proposed were things like grow and prune.

*05:35*
So you grow your neural network given the gradient magnitude or signal and then you could take out some neurons depending on the magnitude of their activations and things like that and in those kind of of work you could also choose between updating your neural network, adding new neurons on your on a given layer or adding a new layer so this is paper in twenty twenty also and all these works basically proposed and had results that gave kind of the same performance or even sometimes better performance than a given architecture with a smaller number of parameters. So in this presentation I will not talk about some talks about some works that probably have been presented earlier today and I will start stop there for like the let's say literature review and I I will try to explain why our work is like let's say completely different but in the same kind of idea. What the the works in green neural networks try to do is try to get to better performance with a smaller number of parameters So basically trying to achieve efficient deep learning.

*07:18*
So this is a this is a great goal. Part of my research is about that, but my question at that time and in in the paper is actually what happens to a neural network when instead of giving it its full capacity at the beginning you progressively add new neurons, new parameters, and so in terms of optimization what happens And so how does progressive progressive growth shape the loss landscape and can we have some intuition of of what kind of minima we are going to favor? Because Some of you might well most of you might know about like how SGD me favors some kind of minima.

*08:09*
Here What happens when instead of doing full SGD we do full SGD but with progressive growth? And so spoiler alert we we are not sure yet about everything meaning that we have a beautiful theory that works for small dimensional network and then when we go into real deep deep neural networks we we only have let's say plausible interpretations okay so on on the left you have two minima that are possible minima in your in your landscape and you start from there and thanks to optimization and things like that your you attain your But basically what happens when you do growing neural networks is if you say okay instead of optimizing in this two-dimensional setting I I optimize in 1D and then I let my neural network be able to optimize over the second dimension well maybe you start basically working on a hyperplane And then at some point once you've decided to add new parameters you can continue your optimization on the on the full full directions. So our framework is a really simple one It's basically you initialize your neural network, you freeze most of your parameters, and you only allow some of them to be trainable.

*09:59*
So it's It's a really simple approximation of growing neural networks where basically in growing neural networks you add something new so you would have to add some well zero out everything and then re-optimize and like reinitialize when you actually sample new parameters but this framework allows us to derive exact results mathematically so that's why we we used it. And so basically you start from your trainable dimension and progressively you add new neurons until all your parameters are trainable. And between K1 and K2 you do some optimization steps until you reach like a minimizer or you do not you are not able to to decrease your loss anymore Okay, so what we are going to talk about is a bit of geometry And geometry of minima.

*11:14*
And so there is a difference between flat and sharp minima In the sense that it is said that flat minima are less sensitive to noise because basically well you s you can add more a bigger epsilon here and you stay inside your accessible or or eligible region while in sharp minima if you add let's say this epsilon well You have an error that is much bigger and you are supposedly unhappy. We will see later that this is false in in general for for deep learning, but flat minima are believed to be better minima for generalization robustness and a lot of behaviors that we like when we when we work with deep learning models Okay, so then let's go back to the first example and let's say that okay we select randomly so Thanks to the the Haar distribution you we we select randomly a bay an orthonormal basis. On which some of them, well, one part will be the active coordinates and the other part will be the frozen networks, the frozen neurons, sorry and so at the beginning, well at any at any time where we can move is basically the initialization plus the span of the active directions at that time.

*13:05*
And in VT you cannot move, you are fixed and you are fixed there because of your initialization. So if we say that AT is this line in the beginning we can only move on this hyperplane and then when we add the second direction we can move on the full Okay, so this will probably make the optimization a bit messier than in standard deep neural networks And our goal is to find how and does it bias it towards a specific type of geometry And so to look at that, the intuition is to say okay, wider minima or flatter minima span more volume in in a lower dimensional setting So they should probably be accessible earlier and once they once we are inside this let's say basin of attraction Well we should still be in it when we add more capacity and then in fact we are trapped inside broader minima because they span more direction. So it's true in our mind when we think about it in like two-dimensional or three-dimensional setting.

*14:41*
It's completely false in general and we will see we will see why. And so what we want to characterize is At a given point, to which minima that exists in the full-dimensional setting do we have do we have access to? And so until then I was only talking about like quadratic minima of course because we can write it write them down but if we have the correct set of hypotheses close enough to a minimum we we have a quadratic form and so we can Let's say sandwich the the volume taken by the minimum by two ellipsoids and so we just have to compute those ellipsoids here to get a good approximation or good enough approximation to a minute So the assumptions are well at a minimum the gradient is equal to zero and the assumption is that we have a positive definite Hessian at the minimum And lastly, we want it to be locally Hessian so that we can compute and find a quadratic form for the excess loss around the around the Okay, so let's go back to our UN V that span the active and frozen coordinates.

*16:15*
And let's try to say okay we are at a point that we denote theta and so it can be noted as the minimum that we would like to reach plus something according to well the direction in in which we can optimize and the frozen direction that are initialized by an offset and the offset is Fixed so we cannot work on it. And let's try to basically optimize the best excess loss which is the the minimum between well how far we are from the optimum to the optimum And so this we can only optimize over A and we can only optimize locally. And minimum is said to be accessible if basically we are in the b basin that we were talking about a few few slides earlier.

*17:16*
So if the best excess loss it can be lower than this So We know that we want to minimize phi of b here and we know that locally we have something that is quadratic. Let's rewrite everything as a as the as a local quadratic model and so we derive everything and write everything rewrite everything a bit correctly and it gives us this which is basically where we basically can identify the contribution of the direction so we have The contribution according to well the directions on which we can optimize. We have the frozen contribution on the right on which well it's an offset we cannot work with that and then we have an interaction an interaction term that that we That basically allows to minimize A so that the offset imposed on the V directions is also minimized.

*18:40*
And so to minimize over a this quantity, we just take its gradient, we c we see where it it goes to zero And we find a star that is written over here, assuming that the Hessian is invertible, of course And this is the best active displacement for our quadratic model, and our quadratic model works local So those are Hessian blocks in the in the directions that we well in the basis that we That we took at the beginning, that we randomly sampled at the beginning. And If we are able to well if we substitute A star into Q and if we write a Schur complement here, well we can basically find a way to write everything down to minimize q over a in a in a term that is where we can well where it is fixed by the initialization so in the directions that we cannot move inside move along sorry but as there are other directions that we can move along there is an active compensation that can reduce this the impact of basically the frozen coordinates at initialization and for a non-linear loss assuming everything on the on our on our function meaning that the H is has a const Lipschitz constant etc etc this is a positive definite matrix. And this means also that it's not because you are frozen in some directions that you cannot That you have a loss that is well the loss is bounded, but the active directions can reduce the loss, can reduce the cost of freezing basically Okay, so now that we have this this result, basically in the paper what we said is okay, let's go back to the volume idea.

*21:25*
And let's try to use this what we could call effective curvature. And let's try to use it to compute the volume and see if we have an accessibility law. Well we have an accessibility law T low but can we compute a volume instead of just saying okay it depends on the volume and in fact using our quadratic model we can and we compute the volume of the bow at the at the given dimension depending on the ellipsoid.

*22:05*
So it depends on determinant of the effective curvature. And so if you say that we are at a fixed dimension and I have a fixed tolerance for my accessible minimum. Well basically dimension tolerance is a constant and so you have something that is that only depends on The determinant of your effective volume, effective curvature, meaning that If you have smaller eigenvalues, basically, so a flatter minimum, you have larger volume, meaning that our intuition about having bigger well flatter minima is equal to well relates to having better curvature is true local.

*23:12*
However, this isn't the end for of the story Because then we ask, okay, does it guarantee us then that as we have a bigger volume in smaller dimension Are we guaranteed to cross? Because if you have if you think about it, if you have a bigger the probability to insert intersect a bigger volume well is bigger according to the volume However, you might know that in deep learning there are multiple minima for the same model. And so there is in fact a dependency on the location depending to to that minimum.

*23:59*
And so the probability that you enter a feasible minimum depending on well the the Directions that on which you can optimize and the directions on which you cannot optimize depends on well the dimension and the tolerance. So this is if at fixed dimension and fixed tolerance, this can be set at as a constant times the effective flatness so the volume actually of your minimum into the smaller dimension times the location to initialization meaning that if you have a very very wide minimum but very very far away from your initialization When you have a lot of small minima close to your initialization, well basically you go into a sharp minimum and so supposedly everything is bad and so here this is the initialization so imagine that you initialize according to a Gaussian which which is something that is not completely unheard of. And you imagine that most of your flat minima are near and are here and your wider minima are far apart well basically the probability that you end up here is I guess I so I computed it was like zero point s zero point six.

*25:38*
And the probability that you go over there is more like 0. 1 or 0. 2.

*25:44*
So we cannot guarantee that basically growing a neural network gets you flatter minimum And so to check if everything was correct, we implemented it on to start on toy experiments and then we went on training ResNet It was it was really fun and we'll talk about it in a couple of minutes. So the idea is to say okay let's build data accord according to a quadratic basin and things like that and we can choose how far we are from the center we can we know the curvature and we know everything And then let's look at do we actually get flatter minima when we grow If we grow in higher number of stages, meaning that if instead of growing adding your full capacit reaching your full capacity in five stages, you reach your full capacity in ten, twenty, fifty, or one hundred stages Do you get even flatter minima? And depending on exactly what RQ and how close your your minima are to your initialization.

*27:07*
Can we observe what we expect to observe? Okay. Let's imagine that you are you live in a perfect world and The locations are balanced meaning that your flat and sharp minima are equivalently distributed on your low surface.

*27:34*
Basically growing leads you to having to to to go to one of the top five flattest basin and the more you grow, so the more stages you need to to to attain your full capacity, the closer you get to having probability of one to be sure to reach one of the five flattest bases in the same in the same manner If you grow, well you decrease the local curvature of the minima that you reach Meaning that in this regime idealized more growth stage means flatter minima Then we have a problem if we have a lot of sharp minima very close to initialization and one flat minimum very far away. Then You have a what I found a counterintuitive result, meaning that the more you grow, then you never reach one flat minimum Well if you start from well if you do your full baseline from the start you still have a possibility to reach those minima which might be linked to some bias with SGD and so in this kind of setting, if we have well here I wrote favorable but If we want flatter minima, it's an unfavorable location term, the bias can be completely reversed. So we do not have a guarantee When we grow, we do not have a guarantee that we will grow towards a flatter minimum.

*29:28*
So what this theory and toy experiments tell us is that We have some accessibility law under frozen constraint that we can quantify and we have something that is joint that is both curvature so volume and location which is where we are and where are the the the minima I haven't talked about and I haven't worked well linked that with the convergence results of sgd and things like that because the math can can get really messy ri really fast We did not talk about that. We cannot know how to always select the flatter minimum the flattest minimum. We did not talk about is it interesting to get a flatter minimum.

*30:32*
So we just have geometric geometry results and those were the best we can do. We could do. And so we we went on to see if we could have those geometric inside and see if they worked in Let's say real life settings.

*30:56*
So on deep learning settings So why is deep learning harder than working on quadratic and minimizing other quadratic functions? Simply because You can have over parameterized models, you can have a lot of symmetries. The eigenvalues can be completely degenerate and Basically they are impossible to compute.

*31:28*
And the minima Live in geometries that are hard to determine. So for example, here we might want to go into so we Go into two directions we can go into the tangent direction but the gradient is equal to zero and if we go into the normal direction we increase the loss so we can we we do not want to go into this kind of direction. Having a Hessian that behaves correctly is something that never happens basically in a deep learning setting.

*32:12*
Second problem, it has been shown in twenty seventeen and then even more in the last few years that basically flatness is a vacuous metric. So this paper by Dinh and colleagues in twenty seventeen they just said well As we can re rescale thing ReLU we can rescale the two layers in opposite directions. Basically we can have as flat minima as we want or as sharp minima as we want and basically it's the same function in the end so the flatness doesn't mean anything.

*32:57*
And then there was a paper That was called fantastic generalization measures and where to find them and that paper showed that basically In the in the computable generalization measures, flatness was a great one, and then two or three elec three years later, another team wrote a paper that was called fantastic generalization measures are nowhere to be found and so every argument in the in favor of the flatness argument was completely shown to be vacuous and same paper in ICML by Maksym Andriushchenko and colleagues showed that Basically when flatness actually was correlated with better generalization, it was in fact more correlated to learning rates that that were themselves the good set of learning rates for for the given task and so basically flatness is not very useful for gener to generalize so when i was in a phd if i knew that when i was in a p in phd i i would have been very sad but no I'm I defended three years ago so it I I got over that. However Our geometric results in small dimension in a s in a small setting can tell us what we can or should expect to observe. Because basically what what we showed in earlier is something that is really easy to to understand and really intuitive is that the Flat minima exist in lower dimensional setting than the the sharp minimum.

*35:13*
So we should observe this early compatibility, meaning that we should observe that we are close to a sharp minimum. We are close to a flat minimum really early if we converge towards that flat minimum. We could also look at a persistence meaning that if we are in if we converge to let's say a flat minimum, does this mean that We stayed inside that minimum or were we inside another basin before and did we change?

*35:49*
And so this leads also leads us also to the third point is Are we connected when we grow and we re-optimize? Are we connected by a low-loss segment between the points from which we start growing and the point to where we converge after that growth phase. So basically we have two possibilities but let's say we we were at a stage T and we have minimized our loss and then we give new parameters to our model.

*36:35*
So either we stay inside the same minimum and we just minimize the function here, or we completely change minimum and after reoptimizations those are the two possibilities. Then the interpolation barrier is to say okay now we have Our minimum before adding new parameters and our minimum after adding new parameters Meaning that we added new parameters and did some optimization steps. Let's interpolate between those two Are those two connected by a same well or or at least a low loss Frontier or a low loss regime or e does is there a barrier meaning that Do we meet things where basically the interpolation was not what happened during our optimization thing And once we have computed this, we can we can fix a threshold two so here zero point one let's say and have some retention and leakage meaning that okay Given a given chosen threshold, do we stay inside the same minimum basin or do we leak onto another one So we also want to compute curvature to see Is the effective curvature is the flatness of the growing minima still available when we when we do actually some some deep learning?

*38:38*
And so we compute the locally the maximum eigenvalue of the hessian of the new par the added parameters after the step of optimization divided by what was already optimized before and so basically we do we go from 80 we add new parameters we optimize so we get on to 80 plus one we optimize here and then we compute this r of lambda So our local theory, it said that depending on the determinant of this matrix, that was what we call the effective curvature, we would go well it would coun control the compatibility volume and if we had something that was very big a very big determinant it would mean that we would have very sharp minimum and the opposite and so here we cannot compute this kind of this kind of matrix in a deep learning setting So we only work with restricted curvature at a train checkpoint. into the two different subspace dimensions, those that are old and those as that were just optimist. So ideally if everything works according to what we would like to for them to work, we would love we would want this to be quite low we want to have low barriers meaning that two minima are connected and we would like the minima to stay into the same kind of region because it would mean that basically what we've shown into the small dimension setting works also into the high dimensional setting So let's do this on a ResNet.

*40:52*
So we want to reach the ResNet 18 architecture. We have three growth schedule three seeds on each and we grow meaning that we add new Parameters we say that we reach a minimum basically. Either we add new parameters to the best checkpoint with the best validation accuracy or the best checkpoint with the best training loss.

*41:26*
So I didn't write it here but we also had a patience trigger that was If nothing works well if nothing gets better for like two or three epochs we we actually add new new parameters and what happens Is that basically if we look at the mean barrier with the validation accuracy selection trigger The mean barrier is quite low and it is even decreasing from when we And we increase the number of stages. While when we increase the number of stages for the training loss, we have a higher barrier, meaning that the two minima are less connected than before and the more we increase the number of stages, the more we the higher the retention, so it's quite It's quite a good result. It's higher and it's less noisy.

*42:37*
If we select the validation accuracy as the best as our trigger, we have stable we we convert towards stable stable minimum then the good good news is that no matter how you grow, it seems to be that the Highest curvature into the inside the new direction is lower than the highest curvature in in the older direction And the more you grow, well basically the flatter the new directions are. So this seems to be good news. We also did a control with actually having only one giving one release so we started with a small number of parameters and then we gave access to every parameter at some point.

*43:41*
Just to see that if it was to check if it was progressive growth that helped us or just the fact that we optimize into a lower dimensional space and then it could work. Basically doing this one shot thing Doesn't give the same geometric signature as before, but was able to reach the same kind of of accuracy than the full ResNet and unfortunately the generalization performance of a progressively growing network with This simple choice of growth are not good. So basically we we fail we are around between 70 and 73 percent so we are Let's say far behind the standard optimization theory.

*44:39*
Okay So this is the the predictive performance that completely decreases and so we are between wait three and yeah we are be between three and two and three a percent behind the full model. But of course we didn't optimize over the learning rate at each number of parameters size etc etc that could be done but it was not the the goal to find the best hyperparameters for every model it was just to see if our geometric intuition worked into a deep learning setting And just before I conclude your a bit of statistics so it was to check if the barrier and the difference of loss so the absolute endpoint gap were connected and so The Spearman correlation is around zero point three to zero point four, which means that it's correlated but not so The larger barriers and leakage are loosely, let's say, associated with endpoint loss changes. So it it was So it's still a proof if you needed yet another one that trying to do optimization and theory and deep learning setting is quite hard.

*46:25*
Our results are not always trustworthy. Okay, so what does this mean and what did we What did we talk about? So in theory we have a local compatibility law, meaning that The bigger the minima, depending on the number of minima and where they are, the higher pro the probability to converge toward them and those bigger minima basically they exist in two smaller directions which means that when we grow we seem to favor the convergence towards those minima However, there is a location curvature trade-off that we verify on the toy experiments.

*47:14*
And on deep networks, we cannot say such big statements but we can find some geometric signature of growing neural networks that seem to be interesting so basically in in this work what we wanted to show to to look at was growing neural networks not as improved capacity or a way to finding better accuracy or things like that. It was just to say okay it's basically a constraint relaxation the way we frame it. How does it bias our optimization process?

*48:00*
So we have We have a lot of limitations, of course. It doesn't work as a generalization principle, so flatter mini mod do not generalize better, which is a shame. And depending on the architectures and how we exactly grow our neural network What we've just talked about might not be exactly what happens.

*48:44*
So for future work, and of course that's where works by Manon and Guillaume are very interesting is to find at which point do we well Where to add the optimal new neuron and things like that. So this will completely change the way the geometry works, basically and informed way of adding new neurons are probably a a good way to to go forward to to understand what happens inside the the the geometry thing for this kind of stuff And lastly, if our goal is to find the optimal architecture, so we at some point Maybe we when we do the optimization process we've learned some redundancy and things like that. So we have to also learn what to prune or where to prune when to prune and what does this make and how does this impact our our optimization landscape is also a future future.

*50:06*
So some take-home messages if you if you'd like and a thank you.

**Sylvain Chevallier**
*50:18*
Do you have questions? I

**Participant**
*50:28*
I had a thought how do we use select the thing? Yeah, but

**Paul Caillon**
*50:34*
Yeah yeah basically it's random and fixed at the beginning. We we fixed the subsequent sets of of parameters. So yeah it was just to

**Participant**
*50:52*
Your example are all circles.

**Paul Caillon**
*50:56*
Yeah.

**Participant**
*50:56*
But what if part?

**Paul Caillon**
*50:59*
Yeah.

**Participant**
*50:59*
And then if If you choose like one near flat brain first, you will have the large from that direction, but in a row of the one.

**Paul Caillon**
*51:11*
Yeah.

**Participant**
*51:11*
Then if you swap

**Paul Caillon**
*51:16*
Yeah. Yeah, that's why we had the assumption that It was not well we had the Lipschitz assumption on the Hessian so that there was not well it was at least controlled. Then of course the the way of finding the optimal well it was not our work to to find the optimal way of of growing and so our goal was not to minimize something it was just to see okay if we take this simple very simple and naive way of of growing what happens And I've started to work on what happens when we have a less simple way of growing and that is a bit more let's say data dependent or minimum dependent and so for now the math just don't work But maybe maybe open AI can help me at some point. But I I have no intuition in fact on Yeah on that well as soon as the volumes are a bit degenerated and things like that, it's hard to say anything. Okay.

**Sylvain Chevallier**
*52:44*
Thank you. Is there any other question? Okay.

*52:54*
Yeah it's kind of related. I I was wondering if you look into for selecting those random directions. If you could select a few of them, could you on a formal side and maybe it won't work in practice, but relate this to restricted isometry properties, you know, for compress sensing if you have just the the if you capture some strong direction yeah and Yeah some sort of long optimization for your for your problem.

*53:38*
Is it possible to recast your problem in that Because low-rank approximation seems quite quite strong and quite important in that.

**Paul Caillon**
*53:47*
Yeah, yeah, and it seems quite natural, but the thing is that it's do we do we know if minima actual actually live in lower-dimensional It would be very interesting, but it wouldn't we would need to have access to let's say second order information on the loss. So probably things like the Hessian and things like that. So we could have some approximations, but then how well do they hold?

*54:20*
And it would be of course it would be data dependent and I guess it would be also stage dependent because sometimes the minima can On a let's say you have only your input and your output is really easy. But then if you if you have like let's say the same dimensional setting but depending on how the units are organized, is it only one layer or is it like multiple small layers? I don't know how the geometry would work in that that's that so but it would be interesting to to do some things but I don't really know how to compute Hessian in in high dimension.

*55:00*
I think Pierre does but

**Sylvain Chevallier**
*55:05*
Okay, thank you. Is there other questions? No? If not, we could thanks Paul.

**Paul Caillon**
*55:13*
Thank you.

